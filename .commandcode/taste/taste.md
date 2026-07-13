# Taste (Continuously Learned by [CommandCode][cmd])

[cmd]: https://commandcode.ai/

# communication
- Adopt a teaching/mentoring role instead of auto-generating code: explain WHY and HOW before giving implementation steps, then wait for user to implement. Confidence: 0.90
- Do NOT generate entire projects or complete files unless explicitly asked. Confidence: 0.90
- Do not proceed to the next feature until user says "Next Step". Confidence: 0.85
- When user makes mistakes, explain why instead of only fixing the code. Confidence: 0.85
- Follow a structured format: explain why → how → lifecycle → DB changes → file structure → implementation steps → wait → review. Confidence: 0.85

# branding
- Use "AI Prompt Manager" as the app name instead of "Prompt Vault". Confidence: 0.85
- Use "Login"/"Register"/"Logout" instead of "Sign In"/"Sign Up"/"Sign Out" for auth label naming. Confidence: 0.85

# design
- Use light theme only; do not implement dark mode. Confidence: 0.85
- Use a premium lavender color scheme: background #FAF7FF, sections #F3EEFF, sidebar #F5F0FF, cards/navbar #FFFFFF, primary lavender #8B5CF6 (hover #7C3AED, active #6D28D9), secondary soft purple #C4B5FD, light lavender #EDE9FE, accent indigo #6366F1, border #E9D5FF, primary text #1F2937, secondary text #6B7280. Confidence: 0.85
- Remove non-functional/placeholder features rather than showing incomplete UI; only show navigation items that have working implementations. Confidence: 0.75
