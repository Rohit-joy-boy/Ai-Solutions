import os
import sys
from PIL import Image, ImageDraw, ImageFont

# Define Output Directory
OUT_DIR = os.path.normpath("c:/Users/Acer/Downloads/ai_solution_web/portfolio-screenshots/diagrams")
if not os.path.exists(OUT_DIR):
    os.makedirs(OUT_DIR, exist_ok=True)

# Color Palette (Premium Dark Mode Slate / Blue / Purple Theme)
BG_COLOR = (15, 23, 42)        # Slate 900
PANEL_COLOR = (30, 41, 59)     # Slate 800
BORDER_COLOR = (71, 85, 105)   # Slate 600
TEXT_COLOR = (248, 250, 252)   # Slate 50
TEXT_MUTED = (148, 163, 184)   # Slate 400
ACCENT_BLUE = (59, 130, 246)   # Blue 500
ACCENT_PURPLE = (139, 92, 246) # Purple 500
LINE_COLOR = (99, 102, 241)    # Indigo 500

# Try to load Arial font, fallback to default if not available
try:
    font_title = ImageFont.truetype("arial.ttf", 28)
    font_header = ImageFont.truetype("arial.ttf", 20)
    font_body = ImageFont.truetype("arial.ttf", 15)
    font_body_bold = ImageFont.truetype("arialbd.ttf", 15)
    font_caption = ImageFont.truetype("arial.ttf", 12)
except IOError:
    font_title = ImageFont.load_default()
    font_header = ImageFont.load_default()
    font_body = ImageFont.load_default()
    font_body_bold = ImageFont.load_default()
    font_caption = ImageFont.load_default()

def draw_rounded_rect(draw, x1, y1, x2, y2, r, fill, outline, width=2):
    """Draw a rounded rectangle with high quality edges"""
    draw.rounded_rectangle([x1, y1, x2, y2], radius=r, fill=fill, outline=outline, width=width)

def draw_arrow(draw, x1, y1, x2, y2, color=LINE_COLOR, width=3):
    """Draw an arrow line with an arrowhead"""
    draw.line([x1, y1, x2, y2], fill=color, width=width)
    # Arrow head
    import math
    angle = math.atan2(y2 - y1, x2 - x1)
    arrow_len = 12
    head_x1 = x2 - arrow_len * math.cos(angle - math.pi/6)
    head_y1 = y2 - arrow_len * math.sin(angle - math.pi/6)
    head_x2 = x2 - arrow_len * math.cos(angle + math.pi/6)
    head_y2 = y2 - arrow_len * math.sin(angle + math.pi/6)
    draw.polygon([x2, y2, head_x1, head_y1, head_x2, head_y2], fill=color)

def generate_system_architecture():
    """Generates the System Architecture Diagram"""
    width, height = 1200, 800
    img = Image.new("RGB", (width, height), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Title
    draw.text((width//2, 40), "AI-Solution — 3-Tier System Architecture", fill=TEXT_COLOR, font=font_title, anchor="mm")
    
    # --- TIER 1: Presentation Layer ---
    draw_rounded_rect(draw, 50, 100, 1150, 280, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, 120), "TIER 1: PRESENTATION LAYER (Client Browser)", fill=ACCENT_BLUE, font=font_header)
    
    # Sub-panels in Tier 1
    # SPA Engine
    draw_rounded_rect(draw, 80, 160, 420, 250, 5, BG_COLOR, BORDER_COLOR)
    draw.text((100, 175), "React 19 Single Page App", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((100, 205), "• TypeScript 5.9 Type Safety\n• Wouter Client-side Routing", fill=TEXT_MUTED, font=font_body)
    
    # Design System
    draw_rounded_rect(draw, 440, 160, 780, 250, 5, BG_COLOR, BORDER_COLOR)
    draw.text((460, 175), "UI & Design System", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((460, 205), "• Tailwind CSS 4 Styling\n• Radix UI Accessible Primitives", fill=TEXT_MUTED, font=font_body)

    # API Client
    draw_rounded_rect(draw, 800, 160, 1120, 250, 5, BG_COLOR, BORDER_COLOR)
    draw.text((820, 175), "tRPC Client", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((820, 205), "• React Query Integration\n• End-to-End Type Safety", fill=TEXT_MUTED, font=font_body)

    # --- TIER 2: Application Layer ---
    draw_rounded_rect(draw, 50, 360, 1150, 540, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, 380), "TIER 2: APPLICATION LAYER (Node.js Web Server)", fill=ACCENT_PURPLE, font=font_header)

    # tRPC API Router
    draw_rounded_rect(draw, 80, 420, 420, 510, 5, BG_COLOR, BORDER_COLOR)
    draw.text((100, 435), "tRPC Endpoint Router", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((100, 465), "• Zod Input Validation Schema\n• End-to-End API Contracts", fill=TEXT_MUTED, font=font_body)

    # LLM Integrations
    draw_rounded_rect(draw, 440, 420, 780, 510, 5, BG_COLOR, BORDER_COLOR)
    draw.text((460, 435), "AI Engine & Fallback", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((460, 465), "• OpenAI GPT-4o-mini API\n• Keyword Pattern Fallback", fill=TEXT_MUTED, font=font_body)

    # Auth & Sessions
    draw_rounded_rect(draw, 800, 420, 1120, 510, 5, BG_COLOR, BORDER_COLOR)
    draw.text((820, 435), "Security Middleware", fill=TEXT_COLOR, font=font_body_bold)
    draw.text((820, 465), "• SHA-256 Admin Hash check\n• HTTP-Only Cookie Sessions", fill=TEXT_MUTED, font=font_body)

    # --- TIER 3: Data Layer ---
    draw_rounded_rect(draw, 50, 620, 1150, 750, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, 640), "TIER 3: DATA PERSISTENCE LAYER", fill=LINE_COLOR, font=font_header)

    # MySQL database
    draw_rounded_rect(draw, 80, 680, 580, 735, 5, BG_COLOR, BORDER_COLOR)
    draw.text((100, 695), "MySQL Database (XAMPP localhost)", fill=TEXT_COLOR, font=font_body_bold)

    # Mock Data Fallback
    draw_rounded_rect(draw, 620, 680, 1120, 735, 5, BG_COLOR, BORDER_COLOR)
    draw.text((640, 695), "In-Memory Mock Fallback Datasets (mockData.ts)", fill=TEXT_COLOR, font=font_body_bold)

    # --- Interconnects ---
    # Presentation to Application
    draw_arrow(draw, 300, 280, 300, 360)
    draw_arrow(draw, 900, 360, 900, 280)
    draw.text((315, 310), "tRPC requests (JSON)", fill=TEXT_MUTED, font=font_caption)
    draw.text((915, 310), "Type-safe responses", fill=TEXT_MUTED, font=font_caption)

    # Application to Data
    draw_arrow(draw, 300, 540, 300, 620)
    draw_arrow(draw, 900, 620, 900, 540)
    draw.text((315, 570), "Drizzle ORM Queries", fill=TEXT_MUTED, font=font_caption)
    draw.text((915, 570), "Query Results / Mock Data", fill=TEXT_MUTED, font=font_caption)

    # Save
    img.save(os.path.join(OUT_DIR, "system_architecture.png"))
    print("Generated system_architecture.png")

def generate_database_erd():
    """Generates the Database Entity Relationship Diagram"""
    width, height = 1400, 900
    img = Image.new("RGB", (width, height), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Title
    draw.text((width//2, 40), "AI-Solution — Database Entity Relationship Diagram (ERD)", fill=TEXT_COLOR, font=font_title, anchor="mm")

    # Helper function to draw table
    def draw_table_card(x, y, w, h, name, fields):
        draw_rounded_rect(draw, x, y, x + w, y + h, 8, PANEL_COLOR, BORDER_COLOR)
        # Header
        draw_rounded_rect(draw, x, y, x + w, y + 35, 8, ACCENT_BLUE, BORDER_COLOR)
        draw.text((x + 15, y + 10), name, fill=TEXT_COLOR, font=font_body_bold)
        
        # Fields
        cur_y = y + 45
        for field, is_pk, is_fk in fields:
            marker = "🔑 " if is_pk else "🔗 " if is_fk else "  "
            color = ACCENT_PURPLE if (is_pk or is_fk) else TEXT_COLOR
            draw.text((x + 10, cur_y), f"{marker}{field}", fill=color, font=font_body)
            cur_y += 24

    # Table Definitions
    # 1. users
    draw_table_card(50, 100, 280, 260, "users", [
        ("id: int (PK)", True, False),
        ("openId: varchar(64) (UK)", False, False),
        ("name: text", False, False),
        ("email: varchar(320)", False, False),
        ("loginMethod: varchar(64)", False, False),
        ("role: enum('user','admin')", False, False),
        ("createdAt: timestamp", False, False),
        ("lastSignedIn: timestamp", False, False)
    ])

    # 2. inquiries
    draw_table_card(380, 100, 280, 260, "inquiries", [
        ("id: int (PK)", True, False),
        ("name: varchar(255)", False, False),
        ("email: varchar(320)", False, False),
        ("phone: varchar(20)", False, False),
        ("companyName: varchar(255)", False, False),
        ("country: varchar(100)", False, False),
        ("jobTitle: varchar(255)", False, False),
        ("jobDetails: text", False, False),
        ("createdAt: timestamp", False, False)
    ])

    # 3. caseStudies
    draw_table_card(710, 100, 280, 210, "caseStudies", [
        ("id: int (PK)", True, False),
        ("title: varchar(255)", False, False),
        ("industry: varchar(100)", False, False),
        ("description: text", False, False),
        ("results: text", False, False),
        ("imageUrl: text", False, False)
    ])

    # 4. testimonials
    draw_table_card(1040, 100, 310, 210, "testimonials", [
        ("id: int (PK)", True, False),
        ("customerName: varchar(255)", False, False),
        ("customerTitle: varchar(255)", False, False),
        ("company: varchar(255)", False, False),
        ("rating: int (1-5)", False, False),
        ("testimonialText: text", False, False),
        ("imageUrl: text", False, False)
    ])

    # 5. adminCredentials
    draw_table_card(50, 480, 280, 140, "adminCredentials", [
        ("id: int (PK)", True, False),
        ("username: varchar(100) (UK)", False, False),
        ("passwordHash: varchar(255)", False, False),
        ("createdAt: timestamp", False, False)
    ])

    # 6. articles (Blog)
    draw_table_card(380, 480, 280, 210, "articles", [
        ("id: int (PK)", True, False),
        ("title: varchar(255)", False, False),
        ("excerpt: text", False, False),
        ("content: text", False, False),
        ("imageUrl: text", False, False),
        ("publishedAt: timestamp", False, False)
    ])

    # 7. events
    draw_table_card(710, 480, 280, 190, "events", [
        ("id: int (PK)", True, False),
        ("title: varchar(255)", False, False),
        ("description: text", False, False),
        ("eventDate: timestamp", False, False),
        ("location: varchar(255)", False, False),
        ("imageUrl: text", False, False)
    ])

    # 8. galleryImages
    draw_table_card(1040, 480, 310, 160, "galleryImages", [
        ("id: int (PK)", True, False),
        ("eventId: int (FK)", False, True),
        ("imageUrl: text", False, False),
        ("caption: varchar(255)", False, False)
    ])

    # Relationship connection line: events.id -> galleryImages.eventId
    # One to many relationship
    # Line starting from events right edge (990, 520) to galleryImages left edge (1040, 520)
    draw.line([990, 530, 1040, 530], fill=ACCENT_PURPLE, width=3)
    # Crow's foot connector notation
    draw.line([1025, 520, 1040, 530], fill=ACCENT_PURPLE, width=3)
    draw.line([1025, 540, 1040, 530], fill=ACCENT_PURPLE, width=3)
    draw.text((1000, 500), "1 : N", fill=TEXT_MUTED, font=font_body)

    # Save
    img.save(os.path.join(OUT_DIR, "database_erd.png"))
    print("Generated database_erd.png")

def generate_data_flow():
    """Generates the Data Flow Diagrams"""
    width, height = 1300, 900
    img = Image.new("RGB", (width, height), BG_COLOR)
    draw = ImageDraw.Draw(img)

    # Title
    draw.text((width//2, 40), "AI-Solution — Core Data Flow Diagrams (DFDs)", fill=TEXT_COLOR, font=font_title, anchor="mm")

    # DF1: Read Flow (Case Studies)
    y1 = 100
    draw_rounded_rect(draw, 50, y1, 1250, y1 + 220, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, y1 + 15), "1. Read Data Flow: Loading Case Studies (client.caseStudies.list)", fill=ACCENT_BLUE, font=font_header)
    
    # Process blocks
    draw_rounded_rect(draw, 80, y1 + 60, 280, y1 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((180, y1 + 95), "CaseStudiesPage\n(React Component)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 380, y1 + 60, 580, y1 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((480, y1 + 95), "tRPC client Query\n(useQuery)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 680, y1 + 60, 880, y1 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((780, y1 + 95), "tRPC Server Router\n(routers.ts)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 980, y1 + 60, 1220, y1 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((1100, y1 + 95), "getCaseStudies()\n(Database / Fallback)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    # Arrows for Read Flow
    draw_arrow(draw, 280, y1 + 95, 380, y1 + 95)
    draw_arrow(draw, 580, y1 + 95, 680, y1 + 95)
    draw_arrow(draw, 880, y1 + 95, 980, y1 + 95)
    draw.text((330, y1 + 75), "Calls", fill=TEXT_MUTED, font=font_caption, anchor="mm")
    draw.text((630, y1 + 75), "HTTP POST", fill=TEXT_MUTED, font=font_caption, anchor="mm")
    draw.text((930, y1 + 75), "Select SQL", fill=TEXT_MUTED, font=font_caption, anchor="mm")

    # Return Flow Arrow
    # Curved return arrow at the bottom
    draw.line([1100, y1 + 130, 1100, y1 + 180], fill=ACCENT_PURPLE, width=3)
    draw.line([1100, y1 + 180, 180, y1 + 180], fill=ACCENT_PURPLE, width=3)
    draw_arrow(draw, 180, y1 + 180, 180, y1 + 130, color=ACCENT_PURPLE)
    draw.text((640, y1 + 195), "Inferred CaseStudy[] Array returned and cached by React Query", fill=TEXT_MUTED, font=font_body, anchor="mm")


    # DF2: Write Flow (Contact Inquiry Submission)
    y2 = 360
    draw_rounded_rect(draw, 50, y2, 1250, y2 + 220, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, y2 + 15), "2. Write Data Flow: Submit Lead Form (client.inquiries.create)", fill=ACCENT_BLUE, font=font_header)

    # Process blocks
    draw_rounded_rect(draw, 80, y2 + 60, 280, y2 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((180, y2 + 95), "Contact intake form\n(Zod resolver checks)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 380, y2 + 60, 580, y2 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((480, y2 + 95), "tRPC Mutation call\n(useMutation)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 680, y2 + 60, 880, y2 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((780, y2 + 95), "Server Zod validation\n(Strict type verification)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 980, y2 + 60, 1220, y2 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((1100, y2 + 95), "createInquiry()\n(MySQL Insert / Log)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    # Arrows for Write Flow
    draw_arrow(draw, 280, y2 + 95, 380, y2 + 95)
    draw_arrow(draw, 580, y2 + 95, 680, y2 + 95)
    draw_arrow(draw, 880, y2 + 95, 980, y2 + 95)
    draw.text((330, y2 + 75), "Validate", fill=TEXT_MUTED, font=font_caption, anchor="mm")
    draw.text((630, y2 + 75), "HTTP POST", fill=TEXT_MUTED, font=font_caption, anchor="mm")
    draw.text((930, y2 + 75), "Verify", fill=TEXT_MUTED, font=font_caption, anchor="mm")

    # Return Flow Arrow
    draw.line([1100, y2 + 130, 1100, y2 + 180], fill=ACCENT_PURPLE, width=3)
    draw.line([1100, y2 + 180, 180, y2 + 180], fill=ACCENT_PURPLE, width=3)
    draw_arrow(draw, 180, y2 + 180, 180, y2 + 130, color=ACCENT_PURPLE)
    draw.text((640, y2 + 195), "Success response returned → Form resets & triggers success Toast", fill=TEXT_MUTED, font=font_body, anchor="mm")


    # DF3: AI Chatbot Flow
    y3 = 620
    draw_rounded_rect(draw, 50, y3, 1250, y3 + 240, 10, PANEL_COLOR, BORDER_COLOR)
    draw.text((70, y3 + 15), "3. AI Chatbot Workflow (client.chat.send)", fill=ACCENT_BLUE, font=font_header)

    # Process blocks
    draw_rounded_rect(draw, 80, y3 + 60, 250, y3 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((165, y3 + 95), "AIChatBox / FloatingChat\n(Message array state)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 290, y3 + 60, 480, y3 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((385, y3 + 95), "Server chat Endpoint\n(routers.ts)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 520, y3 + 60, 710, y3 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((615, y3 + 95), "API Key Config Check\n(hasApiKey: boolean)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    # Fork paths
    draw_rounded_rect(draw, 750, y3 + 60, 960, y3 + 130, 5, BG_COLOR, BORDER_COLOR)
    draw.text((855, y3 + 95), "Mode 1: OpenAI API\n(GPT-4o-mini invocation)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    draw_rounded_rect(draw, 750, y3 + 160, 960, y3 + 230, 5, BG_COLOR, BORDER_COLOR)
    draw.text((855, y3 + 195), "Mode 2: Mock System\n(Keyword-based parsing)", fill=TEXT_COLOR, font=font_body, anchor="mm")

    # Arrows for Chat Flow
    draw_arrow(draw, 250, y3 + 95, 290, y3 + 95)
    draw_arrow(draw, 480, y3 + 95, 520, y3 + 95)
    
    # Fork arrows
    draw_arrow(draw, 710, y3 + 95, 750, y3 + 95)
    # Downward arrow to Mode 2
    draw.line([710, y3 + 95, 725, y3 + 95], fill=LINE_COLOR, width=3)
    draw.line([725, y3 + 95, 725, y3 + 195], fill=LINE_COLOR, width=3)
    draw_arrow(draw, 725, y3 + 195, 750, y3 + 195)
    
    draw.text((730, y3 + 75), "True", fill=TEXT_MUTED, font=font_caption)
    draw.text((730, y3 + 140), "False / Error", fill=TEXT_MUTED, font=font_caption)

    # Save
    img.save(os.path.join(OUT_DIR, "data_flow.png"))
    print("Generated data_flow.png")

if __name__ == "__main__":
    generate_system_architecture()
    generate_database_erd()
    generate_data_flow()
