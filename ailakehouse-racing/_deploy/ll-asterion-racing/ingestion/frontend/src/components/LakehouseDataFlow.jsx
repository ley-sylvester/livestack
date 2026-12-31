import { useId } from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/lakehouse-data-flow.css';

export default function LakehouseDataFlow({ title, stages, children }) {
  const headingId = useId();

  return (
    <section className="glass-card lakehouse-data-flow" aria-labelledby={headingId}>
      <h3 id={headingId}>{title}</h3>
      <ol
        className="lakehouse-data-flow__stages"
        style={{ '--lakehouse-flow-stage-count': stages.length }}
        role="list"
      >
        {stages.map(({ stage, title: name, detail, Icon, tone }, index) => (
          <li className="lakehouse-data-flow__stage" key={stage}>
            <Icon className={tone} size={22} aria-hidden="true" />
            <p className="section-kicker">{stage}</p>
            <h4>{name}</h4>
            <p className="lakehouse-data-flow__detail">{detail}</p>
            {index < stages.length - 1 && (
              <ArrowRight className="lakehouse-data-flow__arrow" size={18} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
      {children}
    </section>
  );
}
