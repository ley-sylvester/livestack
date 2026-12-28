#!/bin/bash
set -euo pipefail

MARKER_FILE="/opt/oracle/oradata/.netsuite_bootstrap_done"
PASSWORD_MARKER_FILE="/opt/oracle/oradata/.netsuite_bootstrap_password.sha256"
BOOTSTRAP_SQL="/tmp/bootstrap_netsuite_cdc.sql"
NETSUITE_PASSWORD="${NETSUITE_DB_PASSWORD:-${DBPASSWORD:-peakgear}}"
GG_SOURCE_PASSWORD="${GOLDENGATE_SOURCE_PASSWORD:-${NETSUITE_PASSWORD}}"
NETSUITE_PASSWORD_SQL="${NETSUITE_PASSWORD//\"/\"\"}"
GG_SOURCE_PASSWORD_SQL="${GG_SOURCE_PASSWORD//\"/\"\"}"

password_fingerprint() {
  if command -v sha256sum >/dev/null 2>&1; then
    printf '%s:%s' "${NETSUITE_PASSWORD}" "${GG_SOURCE_PASSWORD}" | sha256sum | awk '{print $1}'
  else
    printf '%s:%s' "${NETSUITE_PASSWORD}" "${GG_SOURCE_PASSWORD}" | cksum | awk '{print $1}'
  fi
}

PASSWORD_FINGERPRINT="$(password_fingerprint)"

echo "Waiting for FREEPDB1 before bootstrapping NetSuite CDC source"
for attempt in $(seq 1 80); do
  if echo "SELECT 1 FROM dual;" | sqlplus -L -s "system/${ORACLE_PWD:-oracle}@localhost:1521/FREEPDB1" >/dev/null 2>&1; then
    break
  fi
  if [ "${attempt}" = "80" ]; then
    echo "FREEPDB1 did not become available for NetSuite CDC bootstrap"
    exit 1
  fi
  sleep 10
done

if [ -f "${MARKER_FILE}" ]; then
  if [ -f "${PASSWORD_MARKER_FILE}" ] && [ "$(cat "${PASSWORD_MARKER_FILE}")" = "${PASSWORD_FINGERPRINT}" ]; then
    if sqlplus -L -s "/ as sysdba" >/dev/null <<'SQL'
WHENEVER SQLERROR EXIT SQL.SQLCODE
ALTER SESSION SET CONTAINER=FREEPDB1;
DECLARE
  l_open_users NUMBER;
  l_customer_tables NUMBER;
BEGIN
  SELECT COUNT(*) INTO l_open_users
  FROM dba_users
  WHERE username IN ('NETSUITE', 'GGADMIN')
    AND account_status = 'OPEN';

  SELECT COUNT(*) INTO l_customer_tables
  FROM dba_tables
  WHERE owner = 'NETSUITE'
    AND table_name = 'CUSTOMERS';

  IF l_open_users != 2 OR l_customer_tables != 1 THEN
    RAISE_APPLICATION_ERROR(-20000, 'NetSuite CDC bootstrap state is incomplete');
  END IF;
END;
/
EXIT
SQL
    then
      echo "NetSuite CDC source bootstrap already completed"
      exit 0
    fi
  fi

  echo "NetSuite CDC source bootstrap marker is stale; reapplying users, grants, and seed data"
fi

cat > "${BOOTSTRAP_SQL}" <<SQL
WHENEVER SQLERROR EXIT SQL.SQLCODE
SET SERVEROUTPUT ON
SET DEFINE OFF

ALTER SYSTEM SET enable_goldengate_replication=TRUE SCOPE=BOTH;
ALTER SYSTEM SET streams_pool_size=512M SCOPE=BOTH;

DECLARE
  l_min_logging VARCHAR2(8);
BEGIN
  SELECT supplemental_log_data_min INTO l_min_logging FROM v\$database;
  IF l_min_logging <> 'YES' THEN
    EXECUTE IMMEDIATE 'ALTER DATABASE ADD SUPPLEMENTAL LOG DATA';
  END IF;
END;
/

BEGIN
  EXECUTE IMMEDIATE 'ALTER DATABASE FORCE LOGGING';
EXCEPTION
  WHEN OTHERS THEN
    IF SQLCODE != -12920 THEN
      RAISE;
    END IF;
    DBMS_OUTPUT.PUT_LINE('Force logging already enabled');
END;
/

ALTER SESSION SET CONTAINER=FREEPDB1;

DECLARE
  l_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO l_count FROM dba_users WHERE username = 'NETSUITE';
  IF l_count = 0 THEN
    EXECUTE IMMEDIATE 'CREATE USER NETSUITE IDENTIFIED BY "${NETSUITE_PASSWORD_SQL}" DEFAULT TABLESPACE USERS TEMPORARY TABLESPACE TEMP QUOTA UNLIMITED ON USERS';
  ELSE
    EXECUTE IMMEDIATE 'ALTER USER NETSUITE IDENTIFIED BY "${NETSUITE_PASSWORD_SQL}" ACCOUNT UNLOCK';
  END IF;

  SELECT COUNT(*) INTO l_count FROM dba_users WHERE username = 'GGADMIN';
  IF l_count = 0 THEN
    EXECUTE IMMEDIATE 'CREATE USER GGADMIN IDENTIFIED BY "${GG_SOURCE_PASSWORD_SQL}" DEFAULT TABLESPACE USERS TEMPORARY TABLESPACE TEMP QUOTA UNLIMITED ON USERS';
  ELSE
    EXECUTE IMMEDIATE 'ALTER USER GGADMIN IDENTIFIED BY "${GG_SOURCE_PASSWORD_SQL}" ACCOUNT UNLOCK';
  END IF;
END;
/

GRANT CREATE SESSION, CREATE TABLE, CREATE SEQUENCE, CREATE TRIGGER TO NETSUITE;
GRANT UNLIMITED TABLESPACE TO NETSUITE;
GRANT CREATE SESSION, CONNECT, RESOURCE TO GGADMIN;
GRANT SELECT ANY TABLE, FLASHBACK ANY TABLE, SELECT ANY TRANSACTION, SELECT ANY DICTIONARY TO GGADMIN;
GRANT ALTER SYSTEM, ALTER USER TO GGADMIN;
GRANT SELECT_CATALOG_ROLE, OGG_CAPTURE, EXP_FULL_DATABASE, DATAPUMP_EXP_FULL_DATABASE TO GGADMIN;
GRANT LOGMINING TO GGADMIN;
GRANT UNLIMITED TABLESPACE TO GGADMIN;

BEGIN
  DBMS_GOLDENGATE_AUTH.GRANT_ADMIN_PRIVILEGE('GGADMIN');
EXCEPTION
  WHEN OTHERS THEN
    DBMS_OUTPUT.PUT_LINE('GoldenGate admin privilege grant warning: ' || SQLERRM);
END;
/

DECLARE
  l_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO l_count FROM dba_tables WHERE owner = 'NETSUITE' AND table_name = 'CUSTOMERS';
  IF l_count = 0 THEN
    EXECUTE IMMEDIATE q'[
      CREATE TABLE NETSUITE.CUSTOMERS (
        SOURCE_CUSTOMER_ID VARCHAR2(50) PRIMARY KEY,
        CUSTOMER_NAME      VARCHAR2(200) NOT NULL,
        CUSTOMER_TYPE      VARCHAR2(30) NOT NULL,
        EMAIL              VARCHAR2(300),
        PHONE              VARCHAR2(40),
        LOYALTY_TIER       VARCHAR2(40),
        MARKET_SEGMENT     VARCHAR2(120),
        AGE                NUMBER(3),
        INCOME             NUMBER(12,2),
        REGISTRATION_DATE  TIMESTAMP,
        SOURCE_SYSTEM      VARCHAR2(40) DEFAULT 'NetSuite' NOT NULL,
        CREATED_AT         TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
        UPDATED_AT         TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
      )
    ]';
  END IF;
END;
/

CREATE OR REPLACE TRIGGER NETSUITE.CUSTOMERS_BIU
BEFORE INSERT OR UPDATE ON NETSUITE.CUSTOMERS
FOR EACH ROW
BEGIN
  IF INSERTING THEN
    :NEW.CREATED_AT := COALESCE(:NEW.CREATED_AT, SYSTIMESTAMP);
  END IF;
  :NEW.UPDATED_AT := SYSTIMESTAMP;
  :NEW.SOURCE_SYSTEM := COALESCE(:NEW.SOURCE_SYSTEM, 'NetSuite');
END;
/

MERGE INTO NETSUITE.CUSTOMERS target
USING (
  SELECT 'NS10001' SOURCE_CUSTOMER_ID, 'Powertrain Crew 1' CUSTOMER_NAME, 'B2B' CUSTOMER_TYPE, 'crew01@asterion.example' EMAIL, CAST(NULL AS VARCHAR2(40)) PHONE, 'STANDARD' LOYALTY_TIER, 'Engineering Operations' MARKET_SEGMENT, CAST(NULL AS NUMBER(3)) AGE, CAST(NULL AS NUMBER(12,2)) INCOME, TIMESTAMP '2026-01-01 00:00:00' REGISTRATION_DATE FROM dual UNION ALL
  SELECT 'NS10002', 'Race Engineering Crew 1', 'B2B', 'crew02@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10003', 'Instrumentation Crew 1', 'B2B', 'crew03@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10004', 'Inspection Crew 1', 'B2B', 'crew04@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10005', 'Circuit Logistics Crew 1', 'B2B', 'crew05@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10006', 'Assembly Crew 1', 'B2B', 'crew06@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10007', 'Hydraulics Crew 1', 'B2B', 'crew07@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10008', 'Track Support Crew 1', 'B2B', 'crew08@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10009', 'Powertrain Crew 2', 'B2B', 'crew09@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10010', 'Race Engineering Crew 2', 'B2B', 'crew10@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10011', 'Instrumentation Crew 2', 'B2B', 'crew11@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10012', 'Inspection Crew 2', 'B2B', 'crew12@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10013', 'Circuit Logistics Crew 2', 'B2B', 'crew13@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10014', 'Assembly Crew 2', 'B2B', 'crew14@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10015', 'Hydraulics Crew 2', 'B2B', 'crew15@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10016', 'Track Support Crew 2', 'B2B', 'crew16@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10017', 'Powertrain Crew 3', 'B2B', 'crew17@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10018', 'Race Engineering Crew 3', 'B2B', 'crew18@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10019', 'Instrumentation Crew 3', 'B2B', 'crew19@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10020', 'Inspection Crew 3', 'B2B', 'crew20@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10021', 'Circuit Logistics Crew 3', 'B2B', 'crew21@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10022', 'Assembly Crew 3', 'B2B', 'crew22@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10023', 'Hydraulics Crew 3', 'B2B', 'crew23@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual UNION ALL
  SELECT 'NS10024', 'Track Support Crew 3', 'B2B', 'crew24@asterion.example', NULL, 'STANDARD', 'Engineering Operations', NULL, NULL, TIMESTAMP '2026-01-01 00:00:00' FROM dual
) source
ON (target.SOURCE_CUSTOMER_ID = source.SOURCE_CUSTOMER_ID)
WHEN MATCHED THEN UPDATE SET
  target.CUSTOMER_NAME = source.CUSTOMER_NAME,
  target.CUSTOMER_TYPE = source.CUSTOMER_TYPE,
  target.EMAIL = source.EMAIL,
  target.PHONE = source.PHONE,
  target.LOYALTY_TIER = source.LOYALTY_TIER,
  target.MARKET_SEGMENT = source.MARKET_SEGMENT,
  target.AGE = source.AGE,
  target.INCOME = source.INCOME,
  target.REGISTRATION_DATE = source.REGISTRATION_DATE
WHEN NOT MATCHED THEN INSERT (
  SOURCE_CUSTOMER_ID,
  CUSTOMER_NAME,
  CUSTOMER_TYPE,
  EMAIL,
  PHONE,
  LOYALTY_TIER,
  MARKET_SEGMENT,
  AGE,
  INCOME,
  REGISTRATION_DATE
) VALUES (
  source.SOURCE_CUSTOMER_ID,
  source.CUSTOMER_NAME,
  source.CUSTOMER_TYPE,
  source.EMAIL,
  source.PHONE,
  source.LOYALTY_TIER,
  source.MARKET_SEGMENT,
  source.AGE,
  source.INCOME,
  source.REGISTRATION_DATE
);

GRANT SELECT, INSERT, UPDATE, DELETE ON NETSUITE.CUSTOMERS TO GGADMIN;

DECLARE
  l_count NUMBER;
BEGIN
  SELECT COUNT(*) INTO l_count
  FROM dba_log_groups
  WHERE owner = 'NETSUITE'
    AND table_name = 'CUSTOMERS'
    AND log_group_type = 'ALL COLUMN LOGGING';

  IF l_count = 0 THEN
    EXECUTE IMMEDIATE 'ALTER TABLE NETSUITE.CUSTOMERS ADD SUPPLEMENTAL LOG DATA (ALL) COLUMNS';
  END IF;
END;
/

COMMIT;
SQL

echo "Bootstrapping NETSUITE.CUSTOMERS and GoldenGate privileges"
sqlplus -L -s "/ as sysdba" @"${BOOTSTRAP_SQL}"
touch "${MARKER_FILE}"
printf '%s\n' "${PASSWORD_FINGERPRINT}" > "${PASSWORD_MARKER_FILE}"
echo "NetSuite CDC source bootstrap completed"
