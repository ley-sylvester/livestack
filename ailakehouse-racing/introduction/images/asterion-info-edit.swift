// macOS working source for the two editable label panels.
// Usage: swift asterion-info-edit.swift ORIGINAL.png ORACLE_SANS_FONT_DIR OUTPUT.png
// The font directory must contain OracleSans_Rg.ttf and OracleSans_Bd.ttf.
import Foundation
import CoreGraphics
import CoreText
import ImageIO
import UniformTypeIdentifiers

struct RGB {
    let red: UInt8
    let green: UInt8
    let blue: UInt8

    func color(in space: CGColorSpace) -> CGColor {
        CGColor(colorSpace: space, components: [
            CGFloat(red) / 255, CGFloat(green) / 255, CGFloat(blue) / 255, 1
        ])!
    }
}

struct LabelGroup {
    let firstBaseline: CGFloat
    let labels: [String]
}

struct Panel {
    let editRegion: CGRect
    let textX: CGFloat
    let bulletX: CGFloat
    let bulletSample: CGRect
    let fontFile: String
    let textColor: RGB
    let fontSize: CGFloat
    let lineHeight: CGFloat
    let itemSpacing: CGFloat
    let groups: [LabelGroup]
}

// Coordinates use the original PNG's top-left origin.
let panels = [
    Panel(editRegion: CGRect(x: 27, y: 312, width: 174, height: 335),
          textX: 47, bulletX: 28, bulletSample: CGRect(x: 28, y: 323, width: 7, height: 8),
          fontFile: "OracleSans_Rg.ttf", textColor: RGB(red: 255, green: 255, blue: 255),
          fontSize: 17, lineHeight: 17, itemSpacing: 21, groups: [
            LabelGroup(firstBaseline: 332, labels: [
                "Fuel-pump telemetry",
                "Engineering crew records",
                "Inventory records",
                "Component images",
                "Procurement orders",
                "Engineering reports",
                "Component demand signals",
                "Cooling simulations",
                "Component master data",
                "Specifications and test plans"
            ])
          ]),
    Panel(editRegion: CGRect(x: 1043, y: 282, width: 202, height: 363),
          textX: 1062, bulletX: 1044, bulletSample: CGRect(x: 1044, y: 293, width: 7, height: 9),
          fontFile: "OracleSans_Bd.ttf", textColor: RGB(red: 24, green: 21, blue: 19),
          fontSize: 17, lineHeight: 19, itemSpacing: 27, groups: [
            LabelGroup(firstBaseline: 303, labels: [
                "Investigate Pump Performance",
                "Review Kit Logistics",
                "Check Component Stock",
                "Trace Required Checks"
            ]),
            LabelGroup(firstBaseline: 479, labels: [
                "Predict Demand Surges",
                "Compare Simulations",
                "Find Similar Parts",
                "Assess Sourcing Requirements"
            ])
          ])
]

func readImage(_ url: URL) -> CGImage {
    let source = CGImageSourceCreateWithURL(url as CFURL, nil)!
    return CGImageSourceCreateImageAtIndex(source, 0, nil)!
}

func pixelBytes(_ image: CGImage) -> [UInt8] {
    precondition(image.bitsPerPixel == 32 && image.alphaInfo == .noneSkipLast,
                 "Expected an opaque RGB PNG decoded to RGBX")
    return Array(image.dataProvider!.data! as Data)
}

func makeLine(_ text: String, font: CTFont, color: CGColor) -> CTLine {
    CTLineCreateWithAttributedString(NSAttributedString(string: text, attributes: [
        NSAttributedString.Key(kCTFontAttributeName as String): font,
        NSAttributedString.Key(kCTForegroundColorAttributeName as String): color
    ]))
}

func wrap(_ label: String, width: CGFloat, font: CTFont, color: CGColor) -> [CTLine] {
    var current = ""
    var lines: [CTLine] = []
    for word in label.split(separator: " ") {
        let candidate = current.isEmpty ? String(word) : current + " " + word
        if !current.isEmpty &&
            CTLineGetTypographicBounds(makeLine(candidate, font: font, color: color), nil, nil, nil) > width {
            lines.append(makeLine(current, font: font, color: color))
            current = String(word)
        } else {
            current = candidate
        }
    }
    lines.append(makeLine(current, font: font, color: color))
    return lines
}

let args = CommandLine.arguments
precondition(args.count == 4, "Pass the original PNG, font directory, and output PNG")
let input = URL(fileURLWithPath: args[1]).standardizedFileURL
let fontDir = URL(fileURLWithPath: args[2], isDirectory: true)
let output = URL(fileURLWithPath: args[3]).standardizedFileURL
precondition(input != output, "The source and output must be separate files")

let original = readImage(input)
let width = original.width
let height = original.height
let stride = original.bytesPerRow
let space = original.colorSpace!
precondition(width == 1280 && height == 694 && stride == width * 4)
let originalBytes = pixelBytes(original)
var result = originalBytes
let clip = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8,
                     bytesPerRow: stride, space: space,
                     bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
clip.setShouldSmoothFonts(false)

func clearPanel(_ region: CGRect) {
    let right = Int(region.maxX) - 1
    let top = Int(region.minY)
    let rowStart = top * stride + right * 4
    let background = originalBytes[rowStart..<(rowStart + 4)]
    for y in top..<Int(region.maxY) {
        for x in Int(region.minX)..<Int(region.maxX) {
            let start = y * stride + x * 4
            result[start..<(start + 4)] = background
        }
    }
}

func stampBullet(_ panel: Panel, baseline: CGFloat) {
    let sample = panel.bulletSample
    let destinationY = Int(baseline.rounded()) - 10
    let destinationX = Int(panel.bulletX)
    precondition(panel.editRegion.contains(CGRect(x: destinationX, y: destinationY,
                                                  width: Int(sample.width), height: Int(sample.height))))
    for row in 0..<Int(sample.height) {
        let start = (Int(sample.minY) + row) * stride + Int(sample.minX) * 4
        let end = start + Int(sample.width) * 4
        let dest = (destinationY + row) * stride + destinationX * 4
        result[dest..<(dest + end - start)] = originalBytes[start..<end]
    }
}

for panel in panels {
    clearPanel(panel.editRegion)
    let fontURL = fontDir.appendingPathComponent(panel.fontFile)
    let font = CTFontCreateWithGraphicsFont(CGFont(CGDataProvider(url: fontURL as CFURL)!)!,
                                             panel.fontSize, nil, nil)
    let color = panel.textColor.color(in: space)
    for group in panel.groups {
        var baseline = group.firstBaseline
        for label in group.labels {
            let lines = wrap(label, width: panel.editRegion.maxX - panel.textX - 2, font: font, color: color)
            stampBullet(panel, baseline: baseline)
            for (index, line) in lines.enumerated() {
                let lineBaseline = baseline + CGFloat(index) * panel.lineHeight
                let bounds = CTLineGetBoundsWithOptions(line, .useGlyphPathBounds)
                let rect = CGRect(x: panel.textX + bounds.minX, y: lineBaseline - bounds.maxY,
                                  width: bounds.width, height: bounds.height)
                precondition(panel.editRegion.insetBy(dx: 1, dy: 1).contains(rect),
                             "Text exceeds its panel: \(label)")
                clip.textPosition = CGPoint(x: panel.textX, y: CGFloat(height) - lineBaseline)
                CTLineDraw(line, clip)
            }
            baseline += CGFloat(lines.count - 1) * panel.lineHeight + panel.itemSpacing
        }
    }
}

let overlay = clip.data!.assumingMemoryBound(to: UInt8.self)
// Core Graphics writes premultiplied RGBA. Composite over the sampled Adobe RGB fills.
for y in 0..<height {
    for x in 0..<width {
        let offset = y * stride + x * 4
        let alpha = Int(overlay[offset + 3])
        if alpha == 0 { continue }
        precondition(panels.contains { $0.editRegion.contains(CGPoint(x: x, y: y)) })
        for channel in 0..<3 {
            let foreground = Int(overlay[offset + channel])
            let background = Int(result[offset + channel])
            result[offset + channel] = UInt8(min(255, foreground + (background * (255 - alpha) + 127) / 255))
        }
    }
}

let final = CGImage(width: width, height: height, bitsPerComponent: 8, bitsPerPixel: 32,
                    bytesPerRow: stride, space: space, bitmapInfo: original.bitmapInfo,
                    provider: CGDataProvider(data: Data(result) as CFData)!, decode: nil,
                    shouldInterpolate: false, intent: .defaultIntent)!
let encoder = CGImageDestinationCreateWithURL(output as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(encoder, final, nil)
precondition(CGImageDestinationFinalize(encoder))

let exported = readImage(output)
let decoded = pixelBytes(exported)
precondition(exported.width == width && exported.height == height && exported.colorSpace == space)
var changed = 0
for y in 0..<height {
    for x in 0..<width {
        let i = y * stride + x * 4
        precondition(decoded[i..<(i + 3)] == result[i..<(i + 3)], "PNG round-trip changed a pixel")
        if decoded[i..<(i + 3)] != originalBytes[i..<(i + 3)] {
            precondition(panels.contains { $0.editRegion.contains(CGPoint(x: x, y: y)) },
                         "Changed a pixel outside the approved label regions")
            changed += 1
        }
    }
}
precondition(changed > 0)
print("Verified \(width) × \(height), original color profile, \(changed) changed pixels inside the label regions, and zero changes outside.")
