import type { ProcessStep } from "@/types/portfolio";

type ProjectContext = {
  clientBrief: string;
  targetAudience: string;
  purpose: string;
  challenge: string;
  objectives: string[];
  research: string;
  process: ProcessStep[];
  visualIdentity: string;
  finalSolution: string;
  outcome: string;
};

export const projectDetails: Record<string, ProjectContext> = {
  "nyani-app-walkthrough": {
    clientBrief: "Make the Nyani AI learning platform feel simple and welcoming in a short product walkthrough, with the core learning flow clear from the first frame.",
    targetAudience: "Learners, parents and educators exploring an AI supported learning tool for the first time.",
    purpose: "Show how a learner moves from opening the platform to finding and completing a useful lesson, so viewers can quickly understand the product.",
    challenge: "The product has several useful features, but listing them all would make a short video feel crowded. The story needed to explain the main value without burying the learning experience in interface detail.",
    objectives: ["Make the first-use journey easy to follow.", "Show the product interface without slowing the pace.", "End with a clear reason to explore the platform."],
    research: "The direction puts first time learners first: short beats, familiar language and an interface sequence that follows a single learning goal.",
    process: [{ title: "Choose the journey", description: "Focus the story on one learner goal and its useful steps." }, { title: "Storyboard the interface", description: "Arrange product screens into a clear beginning, middle and finish." }, { title: "Animate for clarity", description: "Use motion to guide attention and make each action easy to read." }],
    visualIdentity: "A bright, approachable motion language pairs clean interface framing with confident type and clear transitions.",
    finalSolution: "A short product walkthrough concept that introduces the platform through a focused learner journey.",
    outcome: "The walkthrough gives the product team a reusable way to introduce the platform in launch and onboarding communications.",
  },
  "techpoint-brand-design": {
    clientBrief: "Give a technology brand a more accessible identity that feels capable and current without leaning on cold, overly technical visual clichés.",
    targetAudience: "Small business owners, technology decision makers and teams looking for practical digital support.",
    purpose: "Help people recognise TechPoint quickly and understand that its technology offer is useful, clear and approachable.",
    challenge: "Technical brands often look interchangeable. The identity had to signal expertise while making the business feel easier to approach.",
    objectives: ["Build a recognisable visual signature.", "Make the brand feel credible and approachable.", "Create a system that works across digital and print touchpoints."],
    research: "The direction balances the confidence expected from a technology partner with plainspoken hierarchy and warmer visual cues.",
    process: [{ title: "Find the territory", description: "Map the category conventions and identify room for a more human voice." }, { title: "Build the identity", description: "Set a visual mark, type direction and practical colour system." }, { title: "Test the system", description: "Apply the identity across key customer facing moments." }],
    visualIdentity: "A focused identity system uses clear typography, confident contrast and a recognisable mark to make the brand easier to spot.",
    finalSolution: "A flexible brand direction designed to carry through service pages, proposals, social posts and everyday communication.",
    outcome: "TechPoint gains a coherent direction that can make future digital and marketing material feel like one brand.",
  },
  "265-imports": {
    clientBrief: "Create a cohesive identity for 265 Imports that makes its range of imported goods feel dependable and easy to browse.",
    targetAudience: "Retail customers, resellers and local businesses sourcing imported products.",
    purpose: "Make the business easy to identify across product promotion, customer communication and retail contexts.",
    challenge: "A broad product range can make a small business look inconsistent. The design needed to hold together across very different items and promotions.",
    objectives: ["Establish one recognisable brand anchor.", "Keep promotional information easy to scan.", "Support a wider range of product categories."],
    research: "The visual system prioritises quick recognition and flexible layouts so product imagery and key details can change without losing the brand.",
    process: [{ title: "Organise the offer", description: "Identify the repeatable brand elements across the product range." }, { title: "Define the visual system", description: "Set a clear hierarchy for the brand, product and offer." }, { title: "Apply across touchpoints", description: "Check that the direction holds up in both retail and digital use." }],
    visualIdentity: "A confident identity and clear information hierarchy help the brand stay present while individual products lead the message.",
    finalSolution: "A practical brand system for product promotions, retail communication and social media graphics.",
    outcome: "The identity gives 265 Imports a repeatable foundation for presenting new products with more consistency.",
  },
  "am-laundry": {
    clientBrief: "Shape a fresh and reliable identity for A&M Laundry that makes garment care feel professional and straightforward.",
    targetAudience: "Households, professionals and small organisations looking for convenient laundry care.",
    purpose: "Build confidence at first glance and make it easy for customers to recognise the service in local and digital channels.",
    challenge: "Laundry services depend on trust and repeat use, but many visual identities in the category communicate only the task and not the quality of care.",
    objectives: ["Signal cleanliness and care without feeling generic.", "Keep the logo clear at small sizes.", "Create useful identity applications for service communication."],
    research: "The visual direction pairs simple forms with calm, clean spacing so service details remain easy to read.",
    process: [{ title: "Understand the service", description: "Clarify the main customer promise and moments of contact." }, { title: "Create the mark", description: "Explore recognisable forms that reproduce cleanly." }, { title: "Build applications", description: "Carry the identity into service and promotional material." }],
    visualIdentity: "A crisp, friendly identity direction creates a more considered impression while keeping everyday use practical.",
    finalSolution: "A logo and starter identity system for customer communication, service information and promotions.",
    outcome: "A&M Laundry has a clear visual starting point for building recognition and repeat customer confidence.",
  },
  "kometsa-production": {
    clientBrief: "Give Kometsa Production a distinctive identity that feels ready to tell stories and represent a professional production team.",
    targetAudience: "Artists, businesses, event organisers and collaborators seeking production support.",
    purpose: "Help the production company show up with a clear point of view across project work, social channels and client proposals.",
    challenge: "A production brand must feel expressive enough to stand out but flexible enough to sit beside many different stories and visual styles.",
    objectives: ["Create a memorable production identity.", "Keep the system flexible around varied project imagery.", "Make branded work feel consistent across channels."],
    research: "The direction leaves breathing room for photography and film while using a confident brand voice to tie project work together.",
    process: [{ title: "Set the point of view", description: "Define the character the production brand should bring to each story." }, { title: "Design the identity", description: "Build the mark and graphic language around flexibility." }, { title: "Explore motion", description: "Consider how the identity can introduce and sign off moving work." }],
    visualIdentity: "A bold, adaptable identity gives the production company a strong signature without competing with its commissioned stories.",
    finalSolution: "A brand direction with logo, graphic elements and motion ready applications for production work.",
    outcome: "Kometsa Production can introduce its work with a more recognisable and consistent visual signature.",
  },
  "prime-systems-mw": {
    clientBrief: "Present Prime Systems MW as a professional systems partner and make its offer easier to understand at a glance.",
    targetAudience: "Organisations and decision makers seeking systems, technology and IT support.",
    purpose: "Build trust and guide prospective clients toward the right service conversation.",
    challenge: "Technical services can be difficult to communicate visually. The brand needed to feel credible while helping people find relevant information quickly.",
    objectives: ["Create a professional and recognisable brand language.", "Make service communication clearer.", "Keep the system consistent across proposal and digital use."],
    research: "The approach uses clear hierarchy and purposeful visual cues to make complex service information feel more navigable.",
    process: [{ title: "Clarify the offer", description: "Group services around the questions clients need answered." }, { title: "Design a system", description: "Set identity elements and a clear information hierarchy." }, { title: "Apply the direction", description: "Test the system on service and sales communication." }],
    visualIdentity: "A considered technology identity balances structure and clarity with a confident brand presence.",
    finalSolution: "A visual language for service presentation, client documents and digital touchpoints.",
    outcome: "Prime Systems MW gains a stronger foundation for communicating its services and expertise.",
  },
  "plated-by-sam": {
    clientBrief: "Create an appetising identity for Plated By Sam that connects the food, the presentation and the brand story.",
    targetAudience: "Food lovers, event customers and people discovering the brand through social media.",
    purpose: "Make the brand memorable and make every menu or food post feel unmistakably connected to Plated By Sam.",
    challenge: "Food visuals are naturally varied, so the identity needed to complement photography and dishes without overpowering them.",
    objectives: ["Give the food brand a distinctive personality.", "Create a strong relationship between identity and food imagery.", "Support menus and social promotion."],
    research: "The direction treats each dish as the hero, using a warm and flexible brand system to frame rather than compete with the food.",
    process: [{ title: "Find the appetite", description: "Explore the tone and personality that best fit the food experience." }, { title: "Build the identity", description: "Create a brand language that pairs naturally with imagery." }, { title: "Style the touchpoints", description: "Apply the system to menus, packaging and social content." }],
    visualIdentity: "A contemporary food identity brings warmth, appetite and a clear brand signature into the same frame.",
    finalSolution: "A brand and art direction concept ready to support food presentation, menus and promotional material.",
    outcome: "Plated By Sam receives a more cohesive visual direction for attracting and keeping customer attention.",
  },
  "alonda-redesign": {
    clientBrief: "Explore how Alonda could make roadside convenience services easier to discover and use through a more focused digital experience.",
    targetAudience: "Motorists who need to find nearby roadside help, fuel, food or other practical services while travelling.",
    purpose: "Reduce the effort it takes to find a relevant service and understand the next step in a roadside situation.",
    challenge: "People may be in a hurry or unfamiliar with the area. The experience needed to prioritise discovery and clear next actions over decorative content.",
    objectives: ["Make important services easy to scan.", "Keep the main action clear on mobile.", "Build a consistent visual language for multiple service categories."],
    research: "The concept starts with a mobile-first journey, using plain category names and visible actions to reduce decision time.",
    process: [{ title: "Map roadside needs", description: "Group common tasks around what a driver may need next." }, { title: "Shape the mobile flow", description: "Prioritise location, service discovery and action." }, { title: "Prototype the direction", description: "Explore how the system could work across key service screens." }],
    visualIdentity: "A clear digital visual system uses strong hierarchy and practical colour cues to make service discovery feel direct.",
    finalSolution: "An independent redesign concept for a convenient, mobile-first roadside services platform.",
    outcome: "The concept demonstrates a clearer route from an immediate need to a useful service action.",
  },
  "beauty-works-by-sue": {
    clientBrief: "Create a polished and recognisable identity for Beauty Works By Sue that can help new clients feel confident before booking.",
    targetAudience: "Beauty clients looking for professional services, clear information and a welcoming experience.",
    purpose: "Make the business easier to recognise and give its service communication a consistent, considered feel.",
    challenge: "Beauty identities often share similar visual cues. The direction needed polish and warmth while giving the business its own recognizable signature.",
    objectives: ["Develop a memorable logo direction.", "Balance refinement with approachability.", "Make the identity useful across social and service material."],
    research: "The brand direction uses a refined tone and legible detail so it can feel polished without becoming distant.",
    process: [{ title: "Define the feeling", description: "Set the balance of care, confidence and polish." }, { title: "Explore the mark", description: "Develop a distinctive logo direction with clear small-size use." }, { title: "Build the presence", description: "Apply the identity to service and social contexts." }],
    visualIdentity: "A polished logo and art direction give the business a recognisable presence with room for service imagery to shine.",
    finalSolution: "A brand direction designed to support social posts, booking communication and customer touchpoints.",
    outcome: "Beauty Works By Sue gains a clearer visual signature for presenting its services and welcoming new clients.",
  },
  "uncle-timos-assorted-plug": {
    clientBrief: "Build a flexible retail identity for Uncle Timo’s Assorted Plug that can carry a wide range of products and frequent offers.",
    targetAudience: "Everyday shoppers discovering product offers through social, retail and direct customer communication.",
    purpose: "Help people recognise the shop, understand the offer and find a clear way to ask or buy.",
    challenge: "A varied inventory and quick promotions can make communications feel inconsistent. The system needed to stay recognisable as products changed.",
    objectives: ["Create a distinctive retail signature.", "Keep prices and product information easy to scan.", "Make promotions reusable across social and print."],
    research: "The system starts from repeatable promotional layouts so new products can be introduced quickly without losing the shop’s identity.",
    process: [{ title: "Map the retail rhythm", description: "Understand the information that repeats from offer to offer." }, { title: "Create the identity", description: "Build a flexible signature and visual language." }, { title: "Design promotion formats", description: "Test layouts for different products and offer lengths." }],
    visualIdentity: "A lively and flexible retail identity keeps the brand prominent while product information stays clear.",
    finalSolution: "A brand system for product promotions, social media, retail communication and packaging applications.",
    outcome: "The shop gets a more consistent toolkit for introducing new products and offers.",
  },
};
