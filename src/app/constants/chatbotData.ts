// constants/chatbotData.ts
import { QuickReply } from "../types/chatbot";

export const WELCOME_MESSAGES = {
  en: {
    greeting:
      "👋 Welcome to Christ the King Anglo-Saxon Boarding College! I'm here to help you with any questions about our school.",
    askUserType:
      "To provide you with the most relevant information, could you tell me who you are?",
  },
  fr: {
    greeting:
      "👋 Bienvenue au Christ the King Anglo-Saxon Boarding College! Je suis là pour vous aider avec toutes vos questions sur notre école.",
    askUserType:
      "Pour vous fournir les informations les plus pertinentes, pourriez-vous me dire qui vous êtes?",
  },
};

export const USER_TYPE_OPTIONS: QuickReply[] = [
  {
    id: "prospective-student",
    text: "Prospective Student",
    action: "set_user_type",
    data: { type: "prospective-student" },
  },
  {
    id: "current-student",
    text: "Current Student",
    action: "set_user_type",
    data: { type: "current-student" },
  },
  {
    id: "parent",
    text: "Parent/Guardian",
    action: "set_user_type",
    data: { type: "parent" },
  },
  {
    id: "visitor",
    text: "Just Browsing",
    action: "set_user_type",
    data: { type: "visitor" },
  },
];

export const MAIN_MENU_OPTIONS: Record<string, QuickReply[]> = {
  "prospective-student": [
    {
      id: "admissions",
      text: "📝 Admissions Process",
      action: "show_admissions_info",
    },
    { id: "fees", text: "💰 School Fees", action: "show_fees_info" },
    {
      id: "academics",
      text: "📚 Academic Programs",
      action: "show_academics_info",
    },
    { id: "boarding", text: "🏠 Boarding Life", action: "show_boarding_info" },
    {
      id: "contact",
      text: "📞 Contact Information",
      action: "show_contact_info",
    },
  ],
  "current-student": [
    { id: "portal", text: "🔐 Student Portal", action: "show_portal_info" },
    { id: "schedule", text: "📅 Class Schedule", action: "show_schedule_info" },
    { id: "grades", text: "📊 Grades & Reports", action: "show_grades_info" },
    { id: "events", text: "🎉 Upcoming Events", action: "show_events_info" },
    { id: "support", text: "🆘 Student Support", action: "show_support_info" },
  ],
  parent: [
    {
      id: "parent-portal",
      text: "👥 Parent Portal",
      action: "show_parent_portal_info",
    },
    {
      id: "child-progress",
      text: "📈 Child's Progress",
      action: "show_progress_info",
    },
    { id: "fees-payment", text: "💳 Fee Payment", action: "show_payment_info" },
    {
      id: "communication",
      text: "📞 Communication",
      action: "show_communication_info",
    },
    { id: "events", text: "🎉 School Events", action: "show_events_info" },
  ],
  visitor: [
    { id: "about", text: "🏫 About Our School", action: "show_about_info" },
    { id: "facilities", text: "🏗️ Facilities", action: "show_facilities_info" },
    {
      id: "achievements",
      text: "🏆 Our Achievements",
      action: "show_achievements_info",
    },
    {
      id: "location",
      text: "📍 Location & Contact",
      action: "show_location_info",
    },
    { id: "virtual-tour", text: "🚶 Virtual Tour", action: "show_tour_info" },
  ],
};

export const CHATBOT_RESPONSES = {
  en: {
    admissions: {
      title: "📝 Admissions Information",
      content: `Our admissions process for the 2025/2026 academic year:

🗓️ **Key Dates:**
• Application opens: January 15, 2025
• Application deadline: April 30, 2025
• Entrance exams: May 15, 2025
• Results: June 10, 2025

📋 **Requirements:**
• Completed application form
• Previous academic records
• Birth certificate
• Medical certificate
• Application fee: 25,000 FCFA

📞 **Need Help?** Call our admissions office: +237 677 123 457`,
      quickReplies: [
        {
          id: "apply-now",
          text: "📝 Start Application",
          action: "external_link",
          data: { url: "/admissions" },
        },
        {
          id: "requirements",
          text: "📋 Full Requirements",
          action: "show_requirements",
        },
        { id: "fees", text: "💰 School Fees", action: "show_fees_info" },
        { id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" },
      ],
    },
    fees: {
      title: "💰 School Fees Information",
      content: `**2024/2025 Academic Year Fees:**

📚 **Day Students:**
• Form 1-3: 450,000 FCFA/year
• Form 4-5: 500,000 FCFA/year
• Lower/Upper 6th: 550,000 FCFA/year

🏠 **Boarding Students:**
• Form 1-3: 850,000 FCFA/year
• Form 4-5: 900,000 FCFA/year
• Lower/Upper 6th: 950,000 FCFA/year

💳 **Payment Options:**
• Full payment (5% discount)
• Termly payments
• Mobile money accepted
• Bank transfers

🎓 **Scholarships Available** for excellent students!`,
      quickReplies: [
        {
          id: "scholarships",
          text: "🎓 Scholarship Info",
          action: "show_scholarships",
        },
        {
          id: "payment",
          text: "💳 Payment Methods",
          action: "show_payment_methods",
        },
        { id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" },
      ],
    },
    academics: {
      title: "📚 Academic Programs",
      content: `**Our Comprehensive Curriculum:**

📖 **Secondary Education:**
• GCE O Level preparation (Form 1-5)
• GCE A Level programs (Lower & Upper 6th)
• 18+ subject offerings
• Bilingual education (English & French)

🔬 **Key Subjects:**
• Sciences: Physics, Chemistry, Biology
• Mathematics & Further Mathematics
• Languages: English, French, Literature
• Social Studies: History, Geography, Economics
• ICT & Computer Science

🎯 **Our Results:**
• 98% GCE O Level pass rate
• 95% GCE A Level pass rate
• 100% university placement rate

👨‍🏫 **Small class sizes** ensure personalized attention!`,
      quickReplies: [
        { id: "subjects", text: "📝 Subject Details", action: "show_subjects" },
        { id: "results", text: "📊 Exam Results", action: "show_results" },
        { id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" },
      ],
    },
    boarding: {
      title: "🏠 Boarding Life at CTK Anglo-Saxon",
      content: `**A Home Away from Home:**

🛏️ **Accommodation:**
• Modern dormitories for 450+ students
• Comfortable beds and study areas
• Proper ventilation and lighting
• House system with dedicated housemasters

🍽️ **Meals & Nutrition:**
• 3 nutritious meals daily
• Professional chefs
• Dietary requirements considered
• Clean, spacious dining hall

⏰ **Daily Schedule:**
• 5:30 AM - Wake up
• 6:00 AM - Morning prayers
• 7:00 AM - Breakfast
• 8:30 AM - Classes begin
• 7:30 PM - Evening study period
• 10:00 PM - Lights out

🎯 **Activities:** Sports, clubs, cultural events, and spiritual growth programs`,
      quickReplies: [
        {
          id: "facilities",
          text: "🏗️ Boarding Facilities",
          action: "show_boarding_facilities",
        },
        {
          id: "schedule",
          text: "⏰ Daily Schedule",
          action: "show_daily_schedule",
        },
        { id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" },
      ],
    },
    contact: {
      title: "📞 Contact Information",
      content: `**Get in Touch with Us:**

📍 **Address:**
Mile 4 Nkwen, Bamenda
North West Region, Cameroon

📞 **Phone Numbers:**
• Main Office: +237 677 123 456
• Admissions: +237 677 123 457
• Principal: +237 677 123 458

📧 **Email:**
• General: info@ctkanglosaxon.edu.cm
• Admissions: admissions@ctkanglosaxon.edu.cm

🕒 **Office Hours:**
• Monday-Friday: 7:30 AM - 5:00 PM
• Saturday: 8:00 AM - 2:00 PM
• Sunday: Closed

🚌 **Transportation:** Regular bus services from major towns`,
      quickReplies: [
        {
          id: "directions",
          text: "🗺️ Get Directions",
          action: "show_directions",
        },
        { id: "visit", text: "📅 Schedule Visit", action: "schedule_visit" },
        { id: "back", text: "⬅️ Back to Menu", action: "show_main_menu" },
      ],
    },
  },
  fr: {
    // French translations would go here
    admissions: {
      title: "📝 Informations sur les Admissions",
      content: `Notre processus d'admission pour l'année académique 2025/2026...`,
      // ... French content
    },
    // ... other French responses
  },
};

export const COMMON_QUESTIONS = [
  {
    keywords: ["fee", "fees", "cost", "price", "tuition", "payment"],
    response: "fees",
  },
  {
    keywords: ["admission", "apply", "application", "requirements", "enroll"],
    response: "admissions",
  },
  {
    keywords: ["subjects", "curriculum", "academic", "study", "classes"],
    response: "academics",
  },
  {
    keywords: ["boarding", "dormitory", "accommodation", "housing"],
    response: "boarding",
  },
  {
    keywords: ["contact", "phone", "address", "location", "directions"],
    response: "contact",
  },
  {
    keywords: ["portal", "login", "grades", "results", "student"],
    response: "portal",
  },
];
