export interface BrandColors {
  name: string;
  hex: string;
  rgb: string;
  usage: string;
}

export interface TypographySpec {
  name: string;
  size: string;
  weight: string;
  lineHeight: string;
  usage: string;
}

export const brandColors: BrandColors[] = [
  {
    name: 'Coral Primary',
    hex: '#FF5A5A',
    rgb: 'rgb(255, 90, 90)',
    usage: 'Primary brand color, logo, main CTAs'
  },
  {
    name: 'Slate 900',
    hex: '#0F172A',
    rgb: 'rgb(15, 23, 42)',
    usage: 'Primary text, headers, navigation'
  },
  {
    name: 'Slate 700',
    hex: '#334155',
    rgb: 'rgb(51, 65, 85)',
    usage: 'Secondary text, buttons'
  },
  {
    name: 'Slate 600',
    hex: '#475569',
    rgb: 'rgb(71, 85, 105)',
    usage: 'Muted text, placeholders'
  },
  {
    name: 'Orange 500',
    hex: '#F97316',
    rgb: 'rgb(249, 115, 22)',
    usage: 'Accent color, highlights, warnings'
  },
  {
    name: 'Blue 600',
    hex: '#2563EB',
    rgb: 'rgb(37, 99, 235)',
    usage: 'Information, links, secondary CTAs'
  },
  {
    name: 'Emerald 600',
    hex: '#059669',
    rgb: 'rgb(5, 150, 105)',
    usage: 'Success states, positive indicators'
  },
  {
    name: 'Red 600',
    hex: '#DC2626',
    rgb: 'rgb(220, 38, 38)',
    usage: 'Error states, warnings, alerts'
  }
];

export const typographySpecs: TypographySpec[] = [
  {
    name: 'Display Large',
    size: '48px (3rem)',
    weight: '700 (Bold)',
    lineHeight: '1.1',
    usage: 'Hero headlines, major page titles'
  },
  {
    name: 'Heading 1',
    size: '36px (2.25rem)',
    weight: '700 (Bold)',
    lineHeight: '1.2',
    usage: 'Section headers, main content titles'
  },
  {
    name: 'Heading 2',
    size: '30px (1.875rem)',
    weight: '700 (Bold)',
    lineHeight: '1.2',
    usage: 'Subsection headers'
  },
  {
    name: 'Heading 3',
    size: '24px (1.5rem)',
    weight: '600 (Semibold)',
    lineHeight: '1.3',
    usage: 'Card titles, component headers'
  },
  {
    name: 'Heading 4',
    size: '20px (1.25rem)',
    weight: '600 (Semibold)',
    lineHeight: '1.4',
    usage: 'Small headers, form labels'
  },
  {
    name: 'Body Large',
    size: '20px (1.25rem)',
    weight: '400 (Regular)',
    lineHeight: '1.6',
    usage: 'Important body text, introductions'
  },
  {
    name: 'Body Medium',
    size: '18px (1.125rem)',
    weight: '400 (Regular)',
    lineHeight: '1.6',
    usage: 'Secondary content, descriptions'
  },
  {
    name: 'Body Regular',
    size: '16px (1rem)',
    weight: '400 (Regular)',
    lineHeight: '1.5',
    usage: 'Standard body text, paragraphs'
  },
  {
    name: 'Body Small',
    size: '14px (0.875rem)',
    weight: '400 (Regular)',
    lineHeight: '1.4',
    usage: 'Captions, labels, secondary info'
  }
];

export function generateStyleGuideHTML(): string {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Base64 encoded Veridaq logo
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Veridaq Brand Style Guide</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #0F172A;
            background: #FFFFFF;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 40px 20px;
        }
        
        .header {
            text-align: center;
            margin-bottom: 60px;
            padding-bottom: 40px;
            border-bottom: 2px solid #F1F5F9;
        }
        
        .header-logo {
            width: 60px;
            height: 60px;
            margin: 0 auto 20px;
            background-image: url('/image.png');
            background-size: contain;
            background-repeat: no-repeat;
            background-position: center;
        }
        
        h1 {
            font-size: 48px;
            font-weight: 700;
            margin-bottom: 16px;
            color: #0F172A;
        }
        
        h2 {
            font-size: 36px;
            font-weight: 700;
            margin: 60px 0 30px 0;
            color: #0F172A;
            border-bottom: 3px solid #FF5A5A;
            padding-bottom: 10px;
        }
        
        h3 {
            font-size: 24px;
            font-weight: 600;
            margin: 40px 0 20px 0;
            color: #334155;
        }
        
        .subtitle {
            font-size: 20px;
            color: #475569;
            margin-bottom: 10px;
        }
        
        .date {
            font-size: 16px;
            color: #64748B;
        }
        
        .section {
            margin-bottom: 60px;
        }
        
        .logo-section {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
            margin: 30px 0;
        }
        
        .logo-example {
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 40px;
            text-align: center;
            background: white;
        }
        
        .logo-example.dark {
            background: #0F172A;
            color: white;
        }
        
        .logo-example.gray {
            background: #F1F5F9;
        }
        
        .logo-display {
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
        }
        
        .logo-mark {
            width: 48px;
            height: 48px;
            background: #0F172A;
            border-radius: 8px;
            margin-right: 12px;
            position: relative;
            flex-shrink: 0;
        }
        
        .logo-mark::before {
            content: '📋';
            color: white;
            font-size: 20px;
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }
        
        .logo-text {
            font-size: 28px;
            font-weight: 600;
        }
        
        .logo-caption {
            font-size: 14px;
            opacity: 0.7;
        }
        
        .guidelines {
            background: #F8FAFC;
            border-radius: 12px;
            padding: 30px;
            margin: 30px 0;
        }
        
        .guidelines ul {
            list-style: none;
            padding-left: 0;
        }
        
        .guidelines li {
            margin: 15px 0;
            padding-left: 30px;
            position: relative;
        }
        
        .guidelines li.do::before {
            content: '✓';
            position: absolute;
            left: 0;
            color: #059669;
            font-weight: bold;
            font-size: 18px;
        }
        
        .guidelines li.dont::before {
            content: '✗';
            position: absolute;
            left: 0;
            color: #DC2626;
            font-weight: bold;
            font-size: 18px;
        }
        
        .color-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 30px 0;
        }
        
        .color-card {
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            overflow: hidden;
            background: white;
            box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }
        
        .color-swatch {
            height: 100px;
            width: 100%;
        }
        
        .color-info {
            padding: 20px;
        }
        
        .color-name {
            font-weight: 600;
            font-size: 16px;
            margin-bottom: 8px;
        }
        
        .color-values {
            font-family: 'Monaco', 'Menlo', monospace;
            font-size: 12px;
            color: #64748B;
            margin-bottom: 12px;
        }
        
        .color-usage {
            font-size: 12px;
            color: #475569;
            font-style: italic;
        }
        
        .typography-grid {
            display: grid;
            gap: 30px;
            margin: 30px 0;
        }
        
        .typography-item {
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 30px;
            background: white;
        }
        
        .typography-example {
            margin-bottom: 15px;
            color: #0F172A;
        }
        
        .typography-specs {
            font-size: 12px;
            color: #64748B;
            font-family: 'Monaco', 'Menlo', monospace;
            background: #F8FAFC;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 10px;
        }
        
        .typography-usage {
            font-size: 12px;
            color: #475569;
            font-style: italic;
        }
        
        .component-grid {
            display: grid;
            gap: 30px;
            margin: 30px 0;
        }
        
        .component-example {
            border: 1px solid #E2E8F0;
            border-radius: 12px;
            padding: 30px;
            background: white;
        }
        
        .button-examples {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            margin: 20px 0;
        }
        
        .btn {
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 500;
            text-decoration: none;
            display: inline-block;
            border: none;
            cursor: pointer;
            font-size: 16px;
        }
        
        .btn-primary {
            background: #1e293b;
            color: white;
        }
        
        .btn-secondary {
            background: #475569;
            color: white;
        }
        
        .btn-accent {
            background: #f97316;
            color: white;
        }
        
        .btn-outline {
            background: transparent;
            color: #475569;
            border: 2px solid #e2e8f0;
        }
        
        .btn-ghost {
            background: transparent;
            color: #475569;
        }
        
        .btn-success {
            background: #059669;
            color: white;
        }
        
        .btn-danger {
            background: #DC2626;
            color: white;
        }
        
        .badge-examples {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin: 20px 0;
        }
        
        .badge {
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 14px;
            font-weight: 500;
        }
        
        .badge-primary {
            background: #1e293b;
            color: white;
        }
        
        .badge-blue {
            background: #dbeafe;
            color: #1e40af;
        }
        
        .badge-emerald {
            background: #d1fae5;
            color: #047857;
        }
        
        .badge-orange {
            background: #fed7aa;
            color: #c2410c;
        }
        
        .badge-gray {
            background: #f3f4f6;
            color: #374151;
        }
        
        .form-examples {
            max-width: 400px;
            margin: 20px 0;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-label {
            display: block;
            font-size: 14px;
            font-weight: 500;
            color: #374151;
            margin-bottom: 6px;
        }
        
        .form-input {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #D1D5DB;
            border-radius: 8px;
            font-size: 16px;
            transition: border-color 0.2s;
        }
        
        .form-input:focus {
            outline: none;
            border-color: #F97316;
            box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }
        
        .form-select {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #D1D5DB;
            border-radius: 8px;
            font-size: 16px;
            background: white;
        }
        
        .form-textarea {
            width: 100%;
            padding: 12px 16px;
            border: 1px solid #D1D5DB;
            border-radius: 8px;
            font-size: 16px;
            resize: vertical;
            min-height: 100px;
        }
        
        .footer {
            margin-top: 80px;
            padding-top: 40px;
            border-top: 2px solid #F1F5F9;
            text-align: center;
            color: #64748B;
        }
        
        @media print {
            body { font-size: 12px; }
            .container { padding: 20px; }
            h1 { font-size: 36px; }
            h2 { font-size: 24px; }
            .color-grid { grid-template-columns: repeat(2, 1fr); }
            .logo-section { grid-template-columns: 1fr; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="header-logo"></div>
            <h1>Veridaq Brand Style Guide</h1>
            <p class="subtitle">Comprehensive Brand Guidelines & Visual Identity</p>
            <p class="date">Generated on ${currentDate}</p>
        </div>

        <div class="section">
            <h2>Logo System</h2>
            
            <div class="logo-section">
                <div class="logo-example">
                    <div class="logo-display">
                        <img src="/image.png" alt="Veridaq Logo" style="width: 32px; height: 32px; margin-right: 12px;">
                        <span class="logo-text">Veridaq</span>
                    </div>
                    <p class="logo-caption">Primary Logo - Light Background</p>
                </div>
                
                <div class="logo-example dark">
                    <div class="logo-display">
                        <img src="/image.png" alt="Veridaq Logo" style="width: 32px; height: 32px; margin-right: 12px;">
                        <span class="logo-text">Veridaq</span>
                    </div>
                    <p class="logo-caption">Primary Logo - Dark Background</p>
                </div>
                
                <div class="logo-example gray">
                    <div class="logo-display">
                        <img src="/image.png" alt="Veridaq Logo" style="width: 40px; height: 40px; margin: 0 auto;">
                    </div>
                    <p class="logo-caption">Logo Mark Only</p>
                </div>
            </div>

            <div class="guidelines">
                <h3>Logo Usage Guidelines</h3>
                <ul>
                    <li class="do">Maintain minimum clear space equal to the height of the logo mark</li>
                    <li class="do">Use minimum size of 24px height for digital, 0.5" for print</li>
                    <li class="do">Ensure sufficient contrast with background</li>
                    <li class="do">Use approved color variations only</li>
                    <li class="dont">Never modify colors, proportions, or add effects</li>
                    <li class="dont">Do not place on busy backgrounds</li>
                    <li class="dont">Never rotate, skew, or distort the logo</li>
                    <li class="dont">Do not use outdated versions</li>
                </ul>
            </div>
        </div>

        <div class="section">
            <h2>Color System</h2>
            
            <h3>Primary Colors</h3>
            <div class="color-grid">
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #1e293b"></div>
                    <div class="color-info">
                        <div class="color-name">Slate 800</div>
                        <div class="color-values">
                            HEX: #1e293b<br>
                            RGB: rgb(30, 41, 59)
                        </div>
                        <div class="color-usage">Primary text, headers, navigation</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #334155"></div>
                    <div class="color-info">
                        <div class="color-name">Slate 700</div>
                        <div class="color-values">
                            HEX: #334155<br>
                            RGB: rgb(51, 65, 85)
                        </div>
                        <div class="color-usage">Secondary text, buttons</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #f97316"></div>
                    <div class="color-info">
                        <div class="color-name">Orange 500</div>
                        <div class="color-values">
                            HEX: #f97316<br>
                            RGB: rgb(249, 115, 22)
                        </div>
                        <div class="color-usage">Accent color, highlights, warnings</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #fb923c"></div>
                    <div class="color-info">
                        <div class="color-name">Orange 400</div>
                        <div class="color-values">
                            HEX: #fb923c<br>
                            RGB: rgb(251, 146, 60)
                        </div>
                        <div class="color-usage">Accent light, hover states</div>
                    </div>
                </div>
            </div>

            <h3>Neutral Colors</h3>
            <div class="color-grid">
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #0f172a"></div>
                    <div class="color-info">
                        <div class="color-name">Gray 900</div>
                        <div class="color-values">HEX: #111827</div>
                        <div class="color-usage">Darkest neutral, primary buttons</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #64748b"></div>
                    <div class="color-info">
                        <div class="color-name">Slate 500</div>
                        <div class="color-values">HEX: #64748b</div>
                        <div class="color-usage">Medium neutral, muted text</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #f1f5f9"></div>
                    <div class="color-info">
                        <div class="color-name">Slate 100</div>
                        <div class="color-values">HEX: #f1f5f9</div>
                        <div class="color-usage">Light backgrounds</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #f8fafc"></div>
                    <div class="color-info">
                        <div class="color-name">Slate 50</div>
                        <div class="color-values">HEX: #f8fafc</div>
                        <div class="color-usage">Lightest backgrounds</div>
                    </div>
                </div>
            </div>

            <h3>Status Colors</h3>
            <div class="color-grid">
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #2563EB"></div>
                    <div class="color-info">
                        <div class="color-name">Blue 600</div>
                        <div class="color-values">
                            HEX: #2563EB<br>
                            RGB: rgb(37, 99, 235)
                        </div>
                        <div class="color-usage">Information, links</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #059669"></div>
                    <div class="color-info">
                        <div class="color-name">Emerald 600</div>
                        <div class="color-values">
                            HEX: #059669<br>
                            RGB: rgb(5, 150, 105)
                        </div>
                        <div class="color-usage">Success states</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #f59e0b"></div>
                    <div class="color-info">
                        <div class="color-name">Amber 500</div>
                        <div class="color-values">
                            HEX: #f59e0b<br>
                            RGB: rgb(245, 158, 11)
                        </div>
                        <div class="color-usage">Warning states</div>
                    </div>
                </div>
                
                <div class="color-card">
                    <div class="color-swatch" style="background-color: #dc2626"></div>
                    <div class="color-info">
                        <div class="color-name">Red 600</div>
                        <div class="color-values">
                            HEX: #dc2626<br>
                            RGB: rgb(220, 38, 38)
                        </div>
                        <div class="color-usage">Error states</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>Typography System</h2>
            
            <div class="typography-grid">
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 48px; font-weight: 700; line-height: 1.1;">
                        Display Large
                    </div>
                    <div class="typography-specs">
                        Size: 48px (3rem) | Weight: 700 (Bold) | Line Height: 1.1
                    </div>
                    <div class="typography-usage">Hero headlines, major page titles</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 36px; font-weight: 700; line-height: 1.2;">
                        Heading 1
                    </div>
                    <div class="typography-specs">
                        Size: 36px (2.25rem) | Weight: 700 (Bold) | Line Height: 1.2
                    </div>
                    <div class="typography-usage">Section headers, main content titles</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 30px; font-weight: 700; line-height: 1.2;">
                        Heading 2
                    </div>
                    <div class="typography-specs">
                        Size: 30px (1.875rem) | Weight: 700 (Bold) | Line Height: 1.2
                    </div>
                    <div class="typography-usage">Subsection headers</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 24px; font-weight: 600; line-height: 1.3;">
                        Heading 3
                    </div>
                    <div class="typography-specs">
                        Size: 24px (1.5rem) | Weight: 600 (Semibold) | Line Height: 1.3
                    </div>
                    <div class="typography-usage">Card titles, component headers</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 20px; font-weight: 600; line-height: 1.4;">
                        Heading 4
                    </div>
                    <div class="typography-specs">
                        Size: 20px (1.25rem) | Weight: 600 (Semibold) | Line Height: 1.4
                    </div>
                    <div class="typography-usage">Small headers, form labels</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 20px; font-weight: 400; line-height: 1.6;">
                        Large body text for important introductory content and key messaging that needs emphasis.
                    </div>
                    <div class="typography-specs">
                        Size: 20px (1.25rem) | Weight: 400 (Regular) | Line Height: 1.6
                    </div>
                    <div class="typography-usage">Important body text, introductions</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 18px; font-weight: 400; line-height: 1.6;">
                        Medium body text for secondary content and descriptions that support the main messaging.
                    </div>
                    <div class="typography-specs">
                        Size: 18px (1.125rem) | Weight: 400 (Regular) | Line Height: 1.6
                    </div>
                    <div class="typography-usage">Secondary content, descriptions</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 16px; font-weight: 400; line-height: 1.5;">
                        Regular body text for most content, descriptions, and general information throughout the application interface.
                    </div>
                    <div class="typography-specs">
                        Size: 16px (1rem) | Weight: 400 (Regular) | Line Height: 1.5
                    </div>
                    <div class="typography-usage">Standard body text, paragraphs</div>
                </div>
                
                <div class="typography-item">
                    <div class="typography-example" style="font-size: 14px; font-weight: 400; line-height: 1.4;">
                        Small text for captions, labels, and secondary information that supports the main content.
                    </div>
                    <div class="typography-specs">
                        Size: 14px (0.875rem) | Weight: 400 (Regular) | Line Height: 1.4
                    </div>
                    <div class="typography-usage">Captions, labels, secondary info</div>
                </div>
            </div>
        </div>

        <div class="section">
            <h2>UI Components</h2>
            
            <div class="component-grid">
                <div class="component-example">
                    <h3>Buttons</h3>
                    <div class="button-examples">
                        <button class="btn btn-primary">Primary</button>
                        <button class="btn btn-secondary">Secondary</button>
                        <button class="btn btn-outline">Outline</button>
                        <button class="btn btn-ghost">Ghost</button>
                    </div>
                    <div class="button-examples">
                        <button class="btn btn-accent">Accent</button>
                        <button class="btn btn-success">Success</button>
                        <button class="btn btn-danger">Danger</button>
                    </div>
                    <p><strong>Usage:</strong> Primary for main actions, secondary for supporting actions, accent for special promotions, outline for tertiary actions.</p>
                </div>

                <div class="component-example">
                    <h3>Form Elements</h3>
                    <div class="form-examples">
                        <div class="form-group">
                            <label class="form-label">Text Input</label>
                            <input type="text" class="form-input" placeholder="Enter your text here">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Select Dropdown</label>
                            <select class="form-select">
                                <option>Choose an option</option>
                                <option>EU AMLR 2027 Ready</option>
                                <option>GDPR Compliant</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Textarea</label>
                            <textarea class="form-textarea" placeholder="Enter your message"></textarea>
                        </div>
                    </div>
                </div>

                <div class="component-example">
                    <h3>Badges & Tags</h3>
                    <div class="badge-examples">
                        <span class="badge badge-primary">EU AMLR 2027 Ready</span>
                        <span class="badge badge-blue">GDPR Compliant</span>
                        <span class="badge badge-emerald">Global Coverage</span>
                        <span class="badge badge-orange">Featured</span>
                        <span class="badge badge-gray">Standard</span>
                    </div>
                    <p><strong>Usage:</strong> Use badges to highlight important features, compliance status, or categorize content.</p>
                </div>
            </div>
        </div>

        <div class="footer">
            <p><strong>Veridaq Brand Style Guide</strong></p>
            <p>This document contains proprietary brand guidelines. Please ensure all brand applications follow these specifications.</p>
            <p>For questions about brand usage, contact the marketing team.</p>
        </div>
    </div>
</body>
</html>
  `;
}

export function downloadStyleGuide(): void {
  const htmlContent = generateStyleGuideHTML();
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Veridaq-Brand-Style-Guide.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}