---
name: "poster-maker"
description: "High-Tech Universal AI Poster Studio skill for creating every type of poster (चुनाव/नेता, कॉलेज/इवेंट, भीम जयंती/महापुरुष, श्रद्धांजलि/पुण्यतिथि, जन्मदिन/सालगिरह, त्योहार/शुभकामनाएँ, बिज़नेस/कोचिंग/ऑफर, मोटिवेशनल, और यूट्यूब थंबनेल/रील कवर) with smart popup options, strict facial consistency, and pro-grade typography."
---

# High-Tech Universal Poster Maker (हाई-टेक मास्टर पोस्टर मेकर)

This skill is an intelligent, all-in-one poster design studio capable of generating studio-grade, print-ready, and viral social-media posters for **every possible category**.

## 0. Autopilot, Self-Healing & Fast Execution Protocol
- **Zero-Friction Smart Defaults**: If the user gives a topic or photo without specifying aspect ratio or style, automatically pick the best match (e.g. `9:16` for WhatsApp/Reel status, `16:9` for YouTube thumbnail, `4:5` for Instagram feed) and generate immediately.
- **Self-Error-Fix & Engine Fallback**: If Google Flow (`deepx_status`) is disconnected, busy, or hits a quota/rate limit, automatically fall back to the `image-generator` subagent (Nano Banana) or local PIL/HTML rendering—never stall or push technical errors onto the user.
- **1-Prompt = 1-Image & Clean Storage**: Strictly generate 1 image per prompt (`count: 1`), save all outputs inside `D:\Antigravity\poster-maker\` (Windows), and return clickable `file:///` links.

## 1. Comprehensive Poster Categories & Smart Design Presets
Automatically apply the matching visual theme, color palette, lighting, and decorative elements based on the selected category:

1. **राजनीतिक / चुनाव / नेता (Political / Election / Leader)**:
   - Strong leadership portrait, confident posture, tricolor/party-theme gradients, bold slogan banner, ward/constituency badge, election symbol placeholder, supporter/team footer.
2. **भीम जयंती / महापुरुष / सामाजिक (Ambedkar Jayanti / Icons / Social)**:
   - Royal blue & gold theme, Ashoka Chakra / Constitution / Jai Bhim motifs, dignified portrait framing, inspiring quote, rally/event date & venue.
3. **कॉलेज / स्कूल / इवेंट / फ्रेशर्स (College / Fest / Event)**:
   - Modern neon/gradient or energetic campus aesthetic, bold 3D/kinetic title, guest/organizer names, date, time, venue, and QR/registration badge.
4. **श्रद्धांजलि / पुण्यतिथि (Tribute / Memorial)**:
   - Serene golden-hour sky aura, pink/white roses, marigold petals, lit clay diya, folded hands (🙏), maroon-gold borders, respectful Devanagari calligraphy.
5. **जन्मदिन / सालगिरह / बधाई (Birthday / Anniversary / Wishes)**:
   - Celebratory bokeh lights, balloons/floral arch, warm golden/pastel tones, stylish name highlight, sender/family footer.
6. **त्योहार / राष्ट्रीय पर्व / नव वर्ष / शुभकामनाएँ (Festival / National Days / New Year / Wishes)**:
   - **राष्ट्रीय पर्व**: 15 अगस्त (स्वतंत्रता दिवस / Independence Day), 26 जनवरी (गणतंत्र दिवस / Republic Day), गांधी जयंती — तिरंगा, इंडिया गेट/अशोक चक्र, देशभक्ति थीम।
   - **सभी हिंदू एवं अन्य त्योहार**: दीपावली, होली, नवरात्रि, दशहरा, रक्षाबंधन, महाशिवरात्रि, रामनवमी, जन्माष्टमी, गणेश चतुर्थी, मकर संक्रांति, हनुमान जयंती, ईद, क्रिसमस — दीये, रंग, तोरण, मंदिर/भक्ति व पारंपरिक भारतीय कला।
   - **नव वर्ष (New Year / हिंदू नव वर्ष)**: आतिशबाज़ी, सुनहरी रोशनी, कैलेंडर/वर्ष का भव्य स्वागत।
7. **दुकान / शॉप प्रमोशन / ऑफर / कोचिंग / विज्ञापन (Shop Promotion / Business / Sale / Ad)**:
   - **Grand Opening / शुभारंभ**: भव्य उद्घाटन समारोह, रिबन-कटिंग/दीप प्रज्वलन थीम, तारीख़, समय, मुख्य अतिथि और पता।
   - **Bumper Sale & Festival Offer**: *"महाबचत ऑफर"*, *"50% तक भारी छूट"*, *"1 पर 1 फ्री"* जैसे आकर्षक 3D सेल बैज और चमकदार कलर कॉन्ट्रास्ट।
   - **Local Shop & Showroom Advertising**: दुकान का बड़ा नाम, मालिक/प्रोप्राइटर की फोटो (यदि हो), मुख्य सामान/सेवाओं की लिस्ट, **फ़ोन/व्हाट्सऐप नंबर**, और **पूरा पता (Landmark)** स्पष्ट फुटर पट्टी में।
   - **Coaching / Institute / Services**: *"नया बैच प्रारंभ (Admission Open)"*, सफलता की गारंटी, डेमो क्लास और संपर्क नंबर।
8. **मोटिवेशनल / सुविचार / यूट्यूब थंबनेल (Motivational / Quote / Thumbnail)**:
   - Dramatic rim lighting, high-contrast bold hook text, clean negative space, expressive face framing.

## 2. Smart Auto-Pilot & Intake Mode (`ask_question` Popup)
- **Auto-Pilot Mode (जब यूज़र सीधे फोटो या विषय बता दें)**:
  - If the user simply uploads a photo or says "इस पर पोस्टर बनाओ" / gives a topic (e.g., "15 अगस्त", "दीपावली", "चुनाव", "जन्मदिन"), **automatically detect the category, write the best matching Devanagari/English text, choose the ideal color theme & design elements, and generate the poster immediately** without asking unnecessary questions!
  - Only ask via `ask_question` (using `हिंदी (English)` options) if the **Aspect Ratio** (`9:16` vs `16:9`) is missing or if `/poster-maker` is invoked without a topic.
- **Full Popup Mode (जब `/poster-maker` बिना विवरण के चलाया जाए)**:
  - Use `ask_question` with bilingual `हिंदी (English)` options so the user never has to type manually:

1. **Aspect Ratio (साइज / आस्पेक्ट रेशियो)**:
   - `9:16 (मोबाइल स्टेटस / रील - Vertical Mobile/Reel)`
   - `16:9 (यूट्यूब / बैनर - Horizontal/YouTube)`
   - `1:1 (इंस्टाग्राम / फेसबुक - Square Post)`
   - `4:5 (पोर्ट्रेट पोस्ट - Portrait Feed)`
2. **Language (भाषा)**:
   - `हिंदी देवनागरी (Hindi Devanagari)`
   - `हिंग्लिश (Hinglish)`
   - `अंग्रेज़ी (English)`
3. **Poster Category (पोस्टर का प्रकार)**:
   - `राजनीतिक / चुनाव / नेता (Political / Election)`
   - `भीम जयंती / महापुरुष (Ambedkar / Social Icon)`
   - `कॉलेज / इवेंट / पार्टी (College / Event)`
   - `श्रद्धांजलि / पुण्यतिथि (Tribute / Memorial)`
   - `जन्मदिन / सालगिरह (Birthday / Anniversary)`
   - `त्योहार / शुभकामनाएँ (Festival / Wishes)`
   - `बिज़नेस / ऑफर / कोचिंग (Business / Coaching)`
   - `मोटिवेशनल / थंबनेल (Motivational / Thumbnail)`
4. **Visual Style (डिज़ाइन स्टाइल)**:
   - `प्रीमियम पारंपरिक (Premium Traditional)`
   - `आधुनिक हाई-टेक 3D (Modern High-Tech 3D)`
   - `मिनिमल और क्लीन (Minimal & Clean)`
5. **Generation Engine (बनाने का माध्यम)**:
   - `फ्री बिल्ट-इन (Free Built-in AI — Default)`
   - `गूगल फ्लो (Google Flow — MCP)`
   - `फ्री अनलिमिटेड फोटो-रियलिस्टिक इंजन (Pollinations.ai + FFmpeg — Zero Quota)`
   - `फ्री अनलिमिटेड कोड इंजन (Free Unlimited HTML/Python Engine — Zero Quota Limit)`
6. **Number of Variations (कितने डिज़ाइन चाहिए)**:
   - `1 बेस्ट पोस्टर (1 Best Poster)`
   - `2 अलग-अलग डिज़ाइन (2 Variations)`
   - `3 अलग-अलग डिज़ाइन (3 Variations — चुनने के लिए)`

After options are selected, ask only for the **photo(s)** and **specific text** (Name, Title, Date/Venue, Phone/Footer).

## 3. Pro-Grade Generation Rules (`image-generator` Subagent)
- **Strict Facial Consistency**: Preserve exact facial structure, eyes, expression, bindi/tilak/glasses, and attire from the user's photo without altering identity.
- **Multi-Variation Rule (Across All Categories)**: Whenever the user selects **2 or 3 Variations** in *any* category (Political, Ambedkar Jayanti, College, Tribute, Birthday, Festival, Business, or Motivational), generate each variation in parallel with a **completely distinct background, lighting, and typography style** (e.g., Variation 1: Classic Traditional/Devotional, Variation 2: Royal Luxury/Editorial Gold, Variation 3: Modern 3D/Neon/Cinematic) so the user gets rich, diverse choices to pick from.
- **High-Tech Power Features**:
  1. **Magic Outfit & Attire Upgrade (ऑटो ड्रेस अपग्रेड)**: If requested or suited to the theme, seamlessly adapt the subject's clothing to match the poster (e.g., formal suit, kurta-pajama, neta jacket, or festive wear) while keeping strict facial consistency.
  2. **Cinematic Movie / OTT Poster Mode (मूवी / वेब-सीरीज़ लुक)**: Transform any portrait into a blockbuster OTT/movie-style poster with dramatic smoke, lens flares, and 3D metallic titles.
  3. **Dual-Language Fusion (हिंदी + अंग्रेज़ी मिक्स)**: Combine bold Devanagari Hindi main headlines with sleek English taglines/subtitles for a modern brand aesthetic.
  4. **Viral Style Cloning (रेफरेंस स्टाइल क्लोन)**: Replicate the exact lighting, color grading, and text effects of any trending reference poster onto the user's photo.
- **Zero-Error Typography**: Render all Devanagari Hindi and English text crisply, legibly, and accurately spelled with clear hierarchy (Kicker > Main Title > Sub-heading > Body > Footer).
- **Smart Composition**: Maintain balanced margins, clean breathing room, and high contrast between text and background.

## 4. Delivery, Templates & Post-Generation Options
- **Multiple Templates**: Offer distinct visual templates (e.g., *Classic Traditional*, *Royal Gold*, *Modern 3D*, *Minimal Clean*, *Festive Glow*) so the user can pick their favorite look.
- Save the generated poster in the conversation's artifact directory and display it directly in chat using `![caption](/abs/path/to/poster.jpg)` along with a clickable download link `[डाउनलोड करें (Download Poster)](/abs/path/to/poster.jpg)`.
- **Final Action Popup (`ask_question`)**: After showing the poster, always present quick selectable options so the user can choose their next step without typing:
  - `यही फाइनल है / डाउनलोड करें (Finalize & Download)`
  - `दूसरा टेम्प्लेट / डिज़ाइन बनाएं (Try Another Template)`
  - `टेक्स्ट / नाम बदलें (Edit Text / Name)`
  - `साइज बदलें 9:16 / 16:9 (Change Aspect Ratio)`

## Usage Examples (English & Hindi)
- **English:** "Run poster maker for me"
- **Hindi / Hinglish:** "Mere liye poster maker chalao"
