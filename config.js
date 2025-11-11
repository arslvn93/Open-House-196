const config = {
  "property": {
    "streetAddress": "66 Bridge Street ",
    "city": "Addington Highlands",
    "cityStateZip": "Addington Highlands, Ontario  K0H1J0",
    "heroSubtitle": "Discover a home that goes beyond mere living – a 3-bedroom Detached that stands as a beacon of modern architectural brilliance. Spread across an impressive 1465 sq ft and featuring 2 meticulously designed bathrooms, this property represents the perfect intersection of form and function. Each element has been carefully considered to create a living space that is not just a house, but a true reflection of contemporary lifestyle and sophisticated design principles.",
    "backgroundImageUrl": "https://salesgenius.s3.ca-central-1.amazonaws.com/uploads/1762896625983-2-web-or-mls-66 bridge street1.jpg"
  },
  "realtor": {
    "fullName": "Christelle Sam",
    "title": "REALTOR®",
    "phone": "3438007149",
    "email": "christelle@driscollpeca.com",
    "photoUrl": "https://salesgenius.s3.ca-central-1.amazonaws.com/uploads/Christelle.png",
    "bio": "With years of real estate service under our belt, we can assure you that you are in good hands with our team. We are committed to listening to our clients, focusing on their needs and using keen negotiating skills to ensure a successful transaction for both buyers and sellers. With deep local knowledge and a true passion for real estate, we're committed to helping you find the perfect place to call home. Let's make your next move an exciting and rewarding one — we can't wait to work with you!",
    "social": {
      "facebook": "https://www.facebook.com/driscollpecateam/",
      "instagram": "https://www.instagram.com/driscollpecateam",
      "website": "https://www.driscollpeca.com"
    }
  },
  "brokerage": {
    "name": "REAL Broker LTD",
    "logoUrl": "https://yl-clients-prod.s3.amazonaws.com/1c2ff89a-b0f6-4582-ac27-3e2203d89e67117213106_brokeredby_logo_ontario.png",
    "address": "218 Brant Avenue Brantford ON N3T 3H9"
  },
  "openHouse": {
    "eventDate": "",
    "bundleItems": [
            {
                  "icon": "fas fa-home",
                  "text": "Full Property Listing",
                  "url": "https://www.realtor.ca/real-estate/29080353/66-bridge-street-addington-highlands-addington-highlands"
            },
            {
                  "icon": "fas fa-ruler-combined",
                  "text": "Architectural Floor Plan",
                  "url": "https://salesgenius.s3.ca-central-1.amazonaws.com/uploads/1762896416644-Floor Plans.pdf"
            },
            {
                  "icon": "fas fa-video",
                  "text": "Video Tour",
                  "url": "https://youtu.be/o79TPozHUwQ"
            }
      ]
  },
  "meta": {
    "pageTitlePrefix": "🏡 Christelle Sam Open House",
    "navBrandLogoText": "OPEN HOUSE",
    "privacyPolicyLink": "https://driscollpeca.com/privacy.html"
  },
  "settings": {
    "adminWebhookUrl": "https://n8n.salesgenius.co/webhook/openhouseupdate",
    "visitorWebhookUrl": "https://n8n.salesgenius.co/webhook/openhouse",
    "confettiColors": [
      "#6187a7",
      "#f0e9d6",
      "#ffffff",
      "#83a363",
      "#d9ac68"
    ]
  },
  "modalQuestions": [
    {
      "id": "agent_status",
      "questionText": "Are you currently exploring homes with a real estate agent?",
      "options": [
        { "value": "committed", "text": "Yes, I'm committed to an agent." },
        { "value": "not_committed", "text": "No, I'm not committed to an agent." },
        { "value": "gathering_info", "text": "Just gathering information at this stage." }
      ]
    },
    {
      "id": "interest_level",
      "questionText": "How interested are you in this Detached?",
      "options": [
        { "value": "very_interested", "text": "Very interested, actively looking." },
        { "value": "somewhat_interested", "text": "Somewhat interested, keeping options open." },
        { "value": "just_browsing", "text": "Just browsing for now." }
      ]
    },
    {
      "id": "neighborhood_engagement",
      "questionText": "How do you usually enjoy the neighborhood?",
      "options": [
        { "value": "resident_explorer", "text": "I live here and love exploring locally." },
        { "value": "considering_move", "text": "I'm considering moving to this area." },
        { "value": "just_visiting", "text": "Just visiting for the open house." }
      ]
    },
    {
      "id": "feature_attraction",
      "questionText": "What feature attracted you to this home?",
      "options": [
        { "value": "design_layout", "text": "The design and layout." },
        { "value": "location_neighborhood", "text": "The location and neighborhood." },
        { "value": "home_price", "text": "The price of the home." }
      ]
    }
  ],
  "deploymentInfo": {
    "repoId": "1094551911",
    "repoName": "Open-House-196",
    "repoUrl": "https://github.com/arslvn93/Open-House-196",
    "tag": "Open House 66 Bridge Street ",
    "netlifyUrl": "https://services.leadconnectorhq.com/hooks/KxSrsX5ZH2ZttFjyt9hW/webhook-trigger/723v7Nh8JC60wCn3aRmV",
    "siteId": "df873aec-4031-4e49-ab89-321a649f19ba"
  }
};