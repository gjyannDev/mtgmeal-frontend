import { navigate } from "@/lib/navigation";
import type { Flow } from "react-chatbotify";
import { chatbotService } from "../services/chatbot.services";

export const chatbotFlow: Flow = {
  start: {
    message:
      "👋 Welcome to MTGMeal! I'm BotMeal, your personal meal planning assistant. I'm here to help you explore our meal plans, track orders, and answer any questions you have.",
    options: ["Get Started"],
    path: "main_menu",
    chatDisabled: true,
  },

  main_menu: {
    message: "How can I assist you today?",
    options: [
      "View Meal Plans",
      "Track My Order",
      "Ask a Question",
      "Contact Support",
      "FAQs",
    ],
    path: (params) => {
      if (params.userInput === "View Meal Plans") return "view_meal_plans";
      if (params.userInput === "FAQs") return "handle_FAQs";
      if (params.userInput === "Track My Order") return "track_order";
      if (params.userInput === "Ask a Question") return "ask_question_intro";
      if (params.userInput === "Contact Support") return "contact_support";
      return "main_menu";
    },
    chatDisabled: true,
  },

  // ── Ask a Question (AI-Powered) Flow ──
  ask_question_intro: {
    message:
      "🤖 You're now chatting with BotMeal AI!\n\nAsk me anything about our meal plans, delivery, payments, subscriptions, or cancellations.\n\nType your question below:",
    path: "ask_question_process",
    chatDisabled: false, // ✅ Only step where typing is allowed
    function: () => {
      chatbotService.clearHistory();
    },
  },

  ask_question_process: {
    transition: { duration: 0 },
    chatDisabled: true,
    message: async (params) => {
      const userQuestion = params.userInput;

      if (!userQuestion || userQuestion.trim() === "") {
        await params.goToPath("ask_question_intro");
        return "Please type a question so I can help you! 😊";
      }

      try {
        const answer = await chatbotService.askQuestion(userQuestion);
        await params.goToPath("ask_question_result");
        return answer;
      } catch {
        await params.goToPath("ask_question_error");
        return "😔 Sorry, I couldn't process your question right now.";
      }
    },
  },

  ask_question_result: {
    message: "Was that helpful? 😊",
    options: ["Ask Another Question", "Back to Menu"],
    chatDisabled: true,
    path: (params) => {
      if (params.userInput === "Ask Another Question")
        return "ask_question_intro";
      return "main_menu";
    },
  },

  ask_question_error: {
    message: "Would you like to try again or contact support?",
    options: ["Try Again", "Contact Support", "Back to Menu"],
    chatDisabled: true,
    path: (params) => {
      if (params.userInput === "Try Again") return "ask_question_intro";
      if (params.userInput === "Contact Support") return "contact_support";
      return "main_menu";
    },
  },

  // ── View Meal Plans Flow ──
  view_meal_plans: {
    message:
      "We have two delicious meal plans for you! Which one would you like to explore?",
    options: [
      "🥗 Life Style Plan",
      "💪 High Protein Plan",
      "Compare Plans",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "🥗 Life Style Plan") return "lifestyle_plan";
      if (params.userInput === "💪 High Protein Plan")
        return "high_protein_plan";
      if (params.userInput === "Compare Plans") return "compare_plans";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "view_meal_plans";
    },
    chatDisabled: true,
  },

  lifestyle_plan: {
    message:
      "🥗 Life Style Plan\n\nPerfect for balanced daily nutrition!\n\n• Includes breakfast, snack & main meals\n• 3 to 7 meals per day\n• Multiple calorie options\n• Fresh meals delivered Mon–Fri\n\nWould you like to view this plan?",
    options: ["View Life Style Plan", "See Other Plans", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "See Other Plans") return "view_meal_plans";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "lifestyle_plan";
    },
    chatDisabled: true,
  },

  high_protein_plan: {
    message:
      "💪 High Protein Plan\n\nIdeal for muscle gain & fitness goals!\n\n• Focused on protein-rich main meals\n• 2 to 4 meals per day\n• No breakfast/snack — just power meals\n• Perfect for athletes & fitness enthusiasts\n\nWould you like to view this plan?",
    options: ["See Other Plans", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "See Other Plans") return "view_meal_plans";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "high_protein_plan";
    },
    chatDisabled: true,
  },

  compare_plans: {
    message:
      "Here's a quick comparison:\n\n🥗 Life Style Plan\n• 3-7 meals/day\n• Breakfast + Snack + Main Meals\n• Balanced daily nutrition\n\n💪 High Protein Plan\n• 2-4 meals/day\n• Main meals only (no breakfast/snack)\n• Muscle gain & fitness focused\n\nBoth plans offer:\n✓ Multiple calorie options\n✓ Fresh weekly menus\n✓ Mon–Fri delivery\n✓ AM or PM delivery windows",
    options: [
      "View Life Style Plan",
      "View High Protein Plan",
      "View All Plans",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "View Life Style Plan")
        return "redirect_lifestyle";
      if (params.userInput === "View High Protein Plan")
        return "redirect_high_protein";
      if (params.userInput === "View All Plans") return "redirect_all_plans";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "compare_plans";
    },
    chatDisabled: true,
  },

  redirect_all_plans: {
    message: "Taking you to our meal plans page... 🍽️",
    transition: { duration: 1000 },
    path: "main_menu",
    function: () => {
      setTimeout(() => {
        navigate("/meal-plans");
      }, 1000);
    },
    chatDisabled: true,
  },

  // ── Track Order Flow ──
  track_order: {
    message:
      "To track your order, please go to your dashboard where you can see all your subscriptions and daily order statuses.\n\nEach order shows its current stage:\n📋 Scheduled → 👨‍🍳 In Kitchen → ✅ Prepared → 🛵 Assigned → 🚚 Out for Delivery → 📦 Delivered",
    options: ["Go to Dashboard", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Go to Dashboard") return "redirect_dashboard";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "track_order";
    },
    chatDisabled: true,
  },

  redirect_dashboard: {
    message: "Taking you to your dashboard... 📊",
    function: () => {
      window.location.href = "/dashboard";
    },
    chatDisabled: true,
  },

  contact_support: {
    message:
      "Need to reach our team? Here's how:\n\n📧 Email: support@mtgmeal.com\n\nYou can also submit feedback directly from your account:\n• 💬 General inquiries\n• 🛠️ Technical support\n• 📝 Complaints\n• 💡 Suggestions\n\nWe typically respond within 24 hours!",
    options: ["Submit Feedback", "Redirect to Agent", "Back to Menu"],
    chatDisabled: true,
    path: "process_contact_option",
  },

  process_contact_option: {
    transition: { duration: 0 },
    chatDisabled: true,
    path: async (params) => {
      if (params.userInput === "Submit Feedback") {
        setTimeout(() => {
          navigate("/contact");
        }, 1000);
        return "contact_support";
      }
      if (params.userInput === "Redirect to Agent") {
        window.open("https://your-agent-url.com", "_blank");
        return "contact_support";
      }
      if (params.userInput === "Back to Menu") {
        return "main_menu";
      }
      return "contact_support";
    },
  },

  post_selection: {
    message: "Would you like help with anything else?",
    options: [
      "View Meal Plans",
      "Track My Order",
      "Ask a Question",
      "Contact Support",
      "FAQs",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "View Meal Plans") return "view_meal_plans";
      if (params.userInput === "Track My Order") return "track_order";
      if (params.userInput === "Ask a Question") return "ask_question_intro";
      if (params.userInput === "Contact Support") return "contact_support";
      if (params.userInput === "FAQs") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "post_selection";
    },
    chatDisabled: true,
  },

  handle_FAQs: {
    message: "Here are some common questions. Pick a category:",
    options: [
      "Meal Plans & Menu",
      "Orders & Delivery",
      "Payments & Pricing",
      "Subscription & Cancellation",
      "Account & Profile",
      "Back to Menu",
    ],
    path: (params) => {
      if (params.userInput === "Back to Menu") return "main_menu";
      if (params.userInput === "Meal Plans & Menu") return "faq_meal_plans";
      if (params.userInput === "Orders & Delivery") return "faq_orders";
      if (params.userInput === "Payments & Pricing") return "faq_payments";
      if (params.userInput === "Subscription & Cancellation")
        return "faq_subscription";
      if (params.userInput === "Account & Profile") return "faq_account";
      return "handle_FAQs";
    },
    chatDisabled: true,
  },

  // ── Meal Plans & Menu FAQs ──
  faq_meal_plans: {
    message: "What would you like to know about our meal plans?",
    options: [
      "How do meal plans work?",
      "What plans are available?",
      "Can I get a personalized recommendation?",
      "How is the weekly menu decided?",
      "Back to FAQ Categories",
    ],
    path: "faq_meal_plans_answer",
    chatDisabled: true,
  },

  faq_meal_plans_answer: {
    message: (params) => {
      if (params.userInput === "How do meal plans work?") {
        return "Here's how it works:\n\n1. Choose a plan — Life Style or High Protein\n2. Pick your calorie target and meals per day\n3. Select a day bundle (minimum 5 days)\n4. Choose your delivery window (AM or PM)\n5. Your subscription starts on a Monday\n6. We deliver fresh meals Mon–Fri!\n\nYou can also get an AI-powered recommendation based on your health profile.";
      }
      if (params.userInput === "What plans are available?") {
        return "We offer two plan types:\n\n🥗 Life Style Plan\n• Includes breakfast, snack & main meals\n• 3 to 7 meals per day\n• Great for balanced daily nutrition\n\n💪 High Protein Plan\n• Focused on main meals (no breakfast/snack)\n• 2 to 4 meals per day\n• Ideal for muscle gain & fitness goals\n\nEach plan has multiple calorie options to match your needs!";
      }
      if (params.userInput === "Can I get a personalized recommendation?") {
        return "Yes! We use AI to recommend the best plan for you.\n\nJust complete your health profile with:\n• Height, weight & age\n• Activity level\n• Fitness goal (Weight Loss, Muscle Gain, Maintenance, etc.)\n• Any dietary restrictions\n\nOur system will suggest the ideal plan and explain why it's right for you.";
      }
      if (params.userInput === "How is the weekly menu decided?") {
        return "Our team publishes a fresh weekly menu every week for each meal plan.\n\n• Menus cover Monday to Friday\n• Each day has assigned meals for every slot (breakfast, snack, main meals)\n• Meals include full nutritional info — calories, protein, carbs & fats\n• Menus are prepared in our kitchen the day before delivery";
      }
      if (params.userInput === "Back to FAQ Categories") {
        return "Sure! Let's go back.";
      }
      return "Let me know if you have other questions!";
    },
    options: ["Ask another question", "Back to FAQ Categories", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Ask another question") return "faq_meal_plans";
      if (params.userInput === "Back to FAQ Categories") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "faq_meal_plans";
    },
    chatDisabled: true,
  },

  // ── Orders & Delivery FAQs ──
  faq_orders: {
    message: "What would you like to know about orders & delivery?",
    options: [
      "What are your delivery days & hours?",
      "Where do you deliver?",
      "Can I pick up my order instead?",
      "How do I track my order?",
      "What are the delivery windows?",
      "Back to FAQ Categories",
    ],
    path: "faq_orders_answer",
    chatDisabled: true,
  },

  faq_orders_answer: {
    message: (params) => {
      if (params.userInput === "What are your delivery days & hours?") {
        return "We deliver Monday to Friday only.\n\n🕗 Business hours: 8:00 AM – 5:00 PM\n📅 No deliveries on weekends (Saturday & Sunday)\n\nMeals are prepared in our kitchen the day before your delivery date.";
      }
      if (params.userInput === "Where do you deliver?") {
        return "We deliver to select areas with a delivery fee based on your location.\n\nYou can check available delivery areas and fees during checkout. Each area has a specific delivery fee.\n\nIf your area isn't listed yet, feel free to contact our support team!";
      }
      if (params.userInput === "Can I pick up my order instead?") {
        return "Yes! We offer two delivery types:\n\n🚗 Local Delivery — We bring meals to your door\n🏪 Store Pickup — Pick up from our location\n\nYou can choose your preferred option when subscribing.";
      }
      if (params.userInput === "How do I track my order?") {
        return "Each order goes through these stages:\n\n1. 📋 Scheduled — Your order is queued\n2. 👨‍🍳 In Kitchen — Being prepared\n3. ✅ Prepared — Ready for dispatch\n4. 🛵 Assigned — Rider on the way\n5. 🚚 Out for Delivery — Almost there!\n6. 📦 Delivered — Enjoy your meal!\n\nYou can track your daily order status from your dashboard.";
      }
      if (params.userInput === "What are the delivery windows?") {
        return "We offer two delivery windows:\n\n🌅 AM — Morning delivery\n🌇 PM — Afternoon delivery\n\nYou can select your preferred window when setting up your subscription.";
      }
      if (params.userInput === "Back to FAQ Categories") {
        return "Sure! Let's go back.";
      }
      return "Let me know if you have other questions!";
    },
    options: ["Ask another question", "Back to FAQ Categories", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Ask another question") return "faq_orders";
      if (params.userInput === "Back to FAQ Categories") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "faq_orders";
    },
    chatDisabled: true,
  },

  // ── Payments & Pricing FAQs ──
  faq_payments: {
    message: "What would you like to know about payments & pricing?",
    options: [
      "What payment methods are accepted?",
      "How is the price calculated?",
      "Is there a delivery fee?",
      "Back to FAQ Categories",
    ],
    path: "faq_payments_answer",
    chatDisabled: true,
  },

  faq_payments_answer: {
    message: (params) => {
      if (params.userInput === "What payment methods are accepted?") {
        return "We accept the following payment methods:\n\n💳 Credit / Debit Card\n📱 GCash\n📱 Maya (PayMaya)\n📷 QRPH (QR Code Payment)\n\nAll payments are securely processed through PayMongo.";
      }
      if (params.userInput === "How is the price calculated?") {
        return "Your total depends on:\n\n1. Meal Plan — Life Style or High Protein\n2. Calorie Option — Higher calories may cost more\n3. Day Bundle — More days = better value\n4. Delivery Fee — Based on your delivery area\n\nPrices are shown in Philippine Peso (₱). You'll see the full breakdown at checkout.";
      }
      if (params.userInput === "Is there a delivery fee?") {
        return "Yes, a delivery fee applies based on your selected delivery area.\n\nThe fee is added as a separate line item during checkout so you can see the full cost breakdown before paying.\n\nStore pickup has no delivery fee!";
      }
      if (params.userInput === "Back to FAQ Categories") {
        return "Sure! Let's go back.";
      }
      return "Let me know if you have other questions!";
    },
    options: ["Ask another question", "Back to FAQ Categories", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Ask another question") return "faq_payments";
      if (params.userInput === "Back to FAQ Categories") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "faq_payments";
    },
    chatDisabled: true,
  },

  // ── Subscription & Cancellation FAQs ──
  faq_subscription: {
    message: "What would you like to know about subscriptions?",
    options: [
      "Can I cancel my subscription?",
      "How do refunds work?",
      "When does my subscription start?",
      "What happens after my plan ends?",
      "Back to FAQ Categories",
    ],
    path: "faq_subscription_answer",
    chatDisabled: true,
  },

  faq_subscription_answer: {
    message: (params) => {
      if (params.userInput === "Can I cancel my subscription?") {
        return "Yes, you can request a cancellation anytime!\n\nHere's how:\n1. Go to your subscription\n2. Submit a cancellation request with your reason\n3. Our team will review it\n4. Once approved, remaining scheduled orders are cancelled\n5. You'll receive a pro-rated refund for unused days\n\nYou can only have one pending cancellation request per subscription.";
      }
      if (params.userInput === "How do refunds work?") {
        return "Refunds are calculated automatically:\n\n💰 Refund = (Remaining Days ÷ Total Days) × Total Amount\n\nOnce your cancellation is approved:\n• The refund is processed via PayMongo\n• You'll receive an email confirmation\n• The refund goes back to your original payment method\n\nProcessing times depend on your bank or e-wallet.";
      }
      if (params.userInput === "When does my subscription start?") {
        return "Subscriptions always start on a Monday.\n\n📅 When subscribing, you'll pick a start date (must be a Monday)\n📦 Deliveries run Monday to Friday\n🔁 Your daily orders are auto-generated for each business day in your plan\n\nMake sure to subscribe early so your kitchen slot is reserved!";
      }
      if (params.userInput === "What happens after my plan ends?") {
        return "Once all delivery days in your bundle are completed, your subscription status changes to Completed.\n\nYou can then:\n• Subscribe to a new plan anytime\n• Try a different plan type or calorie option\n• Update your health profile for a new recommendation\n\nWe'd love to have you back! 😊";
      }
      if (params.userInput === "Back to FAQ Categories") {
        return "Sure! Let's go back.";
      }
      return "Let me know if you have other questions!";
    },
    options: ["Ask another question", "Back to FAQ Categories", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Ask another question")
        return "faq_subscription";
      if (params.userInput === "Back to FAQ Categories") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "faq_subscription";
    },
    chatDisabled: true,
  },

  // ── Account & Profile FAQs ──
  faq_account: {
    message: "What would you like to know about your account?",
    options: [
      "How do I create an account?",
      "Can I save multiple addresses?",
      "What is the health profile?",
      "How do I reset my password?",
      "How do I send feedback?",
      "Back to FAQ Categories",
    ],
    path: "faq_account_answer",
    chatDisabled: true,
  },

  faq_account_answer: {
    message: (params) => {
      if (params.userInput === "How do I create an account?") {
        return "Signing up is easy!\n\n1. Click Sign Up on the homepage\n2. Enter your email and password\n3. Verify your email with the code we send you\n4. Complete your health profile (optional but recommended!)\n5. Start browsing meal plans!\n\nYou'll need a verified email to subscribe.";
      }
      if (params.userInput === "Can I save multiple addresses?") {
        return "Yes! You can save multiple delivery addresses in your profile.\n\n📍 Add as many addresses as you need\n⭐ Set one as your default\n🗺️ Use our map picker for accurate GPS coordinates\n\nThis makes checkout faster and ensures accurate delivery!";
      }
      if (params.userInput === "What is the health profile?") {
        return "Your health profile helps us recommend the best meal plan for you!\n\nIt includes:\n• Height & weight\n• Age & gender\n• Activity level (Sedentary to Extra Active)\n• Fitness goal (Weight Loss, Muscle Gain, Maintenance, etc.)\n• Dietary restrictions (optional)\n\nOur AI uses this to suggest the ideal plan, calorie target, and meals per day.";
      }
      if (params.userInput === "How do I reset my password?") {
        return "To reset your password:\n\n1. Go to the login page\n2. Click 'Forgot Password'\n3. Enter your registered email\n4. We'll send you a verification code\n5. Enter the code and set a new password\n\nYou can also change your password anytime from your profile settings.";
      }
      if (params.userInput === "How do I send feedback?") {
        return "We'd love to hear from you!\n\nYou can submit feedback from your account with categories like:\n• 💬 General\n• 🛠️ Support\n• 📝 Complaint\n• 💡 Suggestion\n\nYour feedback helps us improve our service!";
      }
      if (params.userInput === "Back to FAQ Categories") {
        return "Sure! Let's go back.";
      }
      return "Let me know if you have other questions!";
    },
    options: ["Ask another question", "Back to FAQ Categories", "Back to Menu"],
    path: (params) => {
      if (params.userInput === "Ask another question") return "faq_account";
      if (params.userInput === "Back to FAQ Categories") return "handle_FAQs";
      if (params.userInput === "Back to Menu") return "main_menu";
      return "faq_account";
    },
    chatDisabled: true,
  },
};
