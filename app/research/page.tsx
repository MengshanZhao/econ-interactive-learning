import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Calendar, User, Download } from "lucide-react"

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Research</h1>
          <p className="text-xl max-w-3xl">
            My research spans development, health, environmental policy, and social simulation. I combine econometric
            methods, randomized field experiments, administrative and survey data, and LLM-based simulation audits to
            study policy design and household decision-making.
          </p>
        </div>
      </section>

      {/* Working Papers */}
      <section className="py-16 bg-card" id="working-papers">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Working Papers</h2>

          <div className="space-y-12">
            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="clean-air"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                When the Worst Compete: Strategic Responses to Environmental Protection Interviews in China
                <span className="text-lg font-semibold text-[color:hsl(var(--primary))] ml-2">(Job Market Paper)</span>
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>March 2024 - Current</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This paper studies the dynamic incentives embedded in China's Environmental Protection Interview (EPI),
                a ranking-driven policy that targets underperforming cities. Using high-frequency air-quality data and a
                Callaway-Sant'Anna difference-in-differences framework, I show that cities at risk of being treated reduce
                PM2.5 by approximately 12.6 μg/m³, nearly three times prior estimates. Reductions peak around 21.7 μg/m³
                in December, consistent with strategic abatement near evaluation windows, and generate measurable
                healthcare cost savings during those periods. Political ties and proximity to capital-region oversight
                shape when cities exert effort, highlighting both the promise and limits of rank-ordered policy design.
              </p>
              <div className="mb-6">
                <a
                  href="https://drive.google.com/file/d/1pgGto6meIjppTYab6yB7SwrMCPw9T8ja/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[color:hsl(var(--primary))] text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Download className="h-5 w-5" />
                  <span>Download PDF</span>
                </a>
              </div>
              <div className="bg-card p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-foreground mb-2">Presentations:</h4>
                <ul className="list-disc list-inside text-foreground space-y-1">
                  <li>Association of Environmental and Resource Economists (AERE), May 2025</li>
                  <li>Western Economic Association International (WEAI), June 2025</li>
                  <li>WSU Student Seminar, November 2025</li>
                  <li>Selected for presentation at 2025 AAEA Annual Meeting</li>
                  <li>Northwest Development Workshop, June 2024</li>
                </ul>
              </div>
            </div>

            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="llm-survey-respondents"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Accuracy Can Reward Collapse: A Field Audit of LLM Survey Respondents
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>Draft Available</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This paper audits LLM respondent simulation in a six-month Nigerian caregiver field trial, showing that
                average accuracy can reward models that collapse onto the cohort's most common direction of change. I
                compare direct structured-context LLM prompting, supervised RandomForest prediction, and Layered
                Respondent Simulation across five fidelity axes: raw error, mean-matched error, variance preservation,
                severe-tail recall, and individual residual alignment. The results show that respondent simulation has
                no single validity score: interpolation can win when strong item anchors exist, while explicit
                population-prior design is needed for weak-anchor outcomes and distributional realism.
              </p>
              <div className="mb-6">
                <a
                  href="https://drive.google.com/file/d/1N3gOFo52ymm5tbo5tyaiwlS49XuzoPMD/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[color:hsl(var(--primary))] text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Download className="h-5 w-5" />
                  <span>Download Draft</span>
                </a>
              </div>
            </div>

            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="birth-timing"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Family Plans and Planning Policy: The Role of Women's Human Capital in Shaping China's Fertility Trends
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>Draft available upon request</span>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Benjamin Cowan</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This paper investigates how women's higher education shapes fertility decisions in China under the
                One-Child and Second-Child Policies. Using provincial college access at age 17 as an instrument and the
                2020 China Family Panel Survey, we find that an additional year of education delays first birth and
                reduces total fertility, especially higher-order births that would violate family planning rules. The
                evidence points to formal employment and institutional penalties as important channels linking education
                to greater policy compliance.
              </p>
            </div>

            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="organic-farming-gender"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Assessing the Impact of Organic Farm Training on Crop Productivity by Gender
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>Draft currently under review</span>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Shanthi Manian, Gregmar I. Galinato, Seollee Park, Suzette P. Galinato, Christian Paul L. Fang, Amelia Bello, Shaira Mae C. Calayugan, and Lorna Sister</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This randomized controlled trial evaluates how organic vegetable technology adoption affects crop
                productivity and gendered labor allocation among 600 farming households in the Philippines. Training and
                starter kits increased adoption of organic technologies, especially labor-intensive homemade fertilizers
                and pesticides among poorer households. Aggregate labor effects mask important heterogeneity: poorer
                households increased female labor in fertilizer and pesticide application, while wealthier households
                reallocated labor toward market-ready inputs. The findings show how technology adoption can change
                production processes and widen gender productivity gaps among poorer households.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work in Progress */}
      <section className="py-16 bg-card" id="work-in-progress">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Work in Progress</h2>

          <div className="space-y-12">
            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="maternal-health-project"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Addressing Maternal Mental Health and Child Undernutrition in Nigeria through Psychological Support
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>2023 - 2025</span>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Seollee Park and Jennifer Ostrowski</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This randomized controlled trial in Gombe State, Nigeria studies whether integrating Problem Management
                Plus (PM+), a WHO-designed low-intensity psychological intervention, into nutrition programs can improve
                maternal psychosocial wellbeing and child outcomes. The project enrolled 754 caregiver-child pairs after
                screening more than 5,400 caregivers and measures impacts across maternal wellbeing, caregiving, child
                feeding, development, nutrition, and health, with additional mechanisms on empowerment and intra-household
                dynamics.
              </p>
            </div>

            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="organic-child-nutrition"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                Organic Farming Training, Child Nutrition, and Intra-Household Mechanisms in Rural Philippines
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Shanthi Manian, Gregmar I. Galinato, Seollee Park, Suzette P. Galinato, Christian Paul L. Fang, Amelia Bello, Shaira Mae C. Calayugan, and Lorna Sister</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This project examines whether organic farming technology training affects child anthropometric and
                nutritional outcomes in rural Philippines, and through which household mechanisms those effects may
                arise. Using experimental household decision-making games, we construct an intra-household bargaining
                power index and study changes in expenditures and time allocation. Intention-to-treat estimates show no
                significant child-outcome effects, while local average treatment effect estimates suggest meaningful gains
                among households that adopt the technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Other Publications and Projects */}
      <section className="py-16 bg-card" id="other-projects">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Other Publications and Projects</h2>

          <div className="space-y-12">

            <div
              className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              id="public-sentiment"
            >
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                The Role of Public Sentiment in Evaluating Lockdown Effects on Mobility: An Application of Natural Language Processing Method
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>September 2020 - Current</span>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Xiaorui Qiu, Qinan Lu, Liufang Su, and Guanming Shi; under review at Economic Modelling</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This study uses county-level COVID-19 tweet sentiment from March to April 2020 to evaluate lockdown
                effects on mobility. Using a Regression Discontinuity in Time model, we find that lockdowns reduced
                mobility by 5.5% for about 10 days and that neutral-tone sentiment had the strongest negative association
                with mobility indices, highlighting the role of public sentiment in evaluating policy effects.
              </p>
            </div>

            <div className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-3 text-foreground">
                The Impacts of COVID-19 on Containerized Agricultural Exports
              </h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Jake Wagner, Eric Jessup, and Ben Kenner</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This project analyzes disruptions from COVID-19 to U.S. agricultural container exports, focusing on
                logistics bottlenecks and supply-chain resilience across ports, commodities, and destination markets.
              </p>
            </div>

            <div className="bg-card rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-2xl font-bold mb-3 text-foreground">Optimal Pricing Policies for Campus Parking</h3>
              <div className="flex flex-wrap gap-4 mb-4 text-foreground">
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-foreground" />
                  <span>Draft available upon request</span>
                </div>
                <div className="flex items-center">
                  <User className="h-5 w-5 mr-2 text-foreground" />
                  <span>with Jake Wagner and David Moore</span>
                </div>
              </div>
              <p className="text-foreground mb-6">
                This project explores efficient campus parking pricing structures that balance demand management,
                revenue generation, and equity concerns.
              </p>
              <div className="bg-card p-4 rounded-lg mb-6">
                <h4 className="font-semibold text-foreground mb-2">Presentation:</h4>
                <ul className="list-disc list-inside text-foreground">
                  <li>Region 10 Transportation Conference, October 2022</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fieldwork Highlight: now placed after Working Papers */}
      <section className="py-16 bg-card" id="maternal-health">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-foreground">Fieldwork Highlight: Maternal Health in Nigeria</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/images/fieldwork-nigeria.jpeg"
                alt="Fieldwork in Nigeria"
                width={600}
                height={400}
                className="field-photo rounded-lg object-cover w-full"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Problem Management Plus (PM+) Intervention</h3>
              <p className="text-foreground mb-4">
                As part of my research on maternal mental health and child undernutrition, I conducted fieldwork in
                Gombe, Nigeria. This project examines the effects of Problem Management Plus (PM+) intervention on
                maternal mental health and child nutrition outcomes.
              </p>
              <p className="text-foreground mb-4">
                Working closely with local teams, I helped design experiments and questionnaires for a randomized
                control trial involving 800 caregivers. I also created audio assistant survey tools for sensitive
                questions and trained data collectors in the field.
              </p>
              <p className="text-foreground mb-6">
                This research aims to provide evidence-based recommendations for improving maternal mental health
                interventions in low-resource settings and understanding their impact on child development outcomes.
              </p>
              <div className="flex items-center text-foreground mb-4">
                <Calendar className="h-5 w-5 mr-2 text-foreground" />
                <span>January 2023 - Present</span>
              </div>
              <div className="flex items-center text-foreground">
                <User className="h-5 w-5 mr-2 text-foreground" />
                <span>Supervisor: Prof. Seollee Park</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Interests */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-foreground">Research Interests</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Development Economics</h3>
              <p className="text-foreground">
                Studying economic development in low and middle-income countries, with a focus on interventions that can
                improve welfare and reduce poverty.
              </p>
            </div>
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Health Economics</h3>
              <p className="text-foreground">
                Investigating maternal and child health outcomes, mental health interventions, and the economic impacts
                of health policies.
              </p>
            </div>
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Environmental Economics</h3>
              <p className="text-foreground">
                Analyzing environmental policies, air quality regulations, and their effects on health outcomes and
                economic behavior.
              </p>
            </div>
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Labor Economics</h3>
              <p className="text-foreground">
                Examining labor market outcomes, human capital development, and the relationship between education,
                fertility, and labor force participation.
              </p>
            </div>
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Transportation Economics</h3>
              <p className="text-foreground">
                Studying transportation systems, pricing mechanisms, and their effects on economic efficiency and
                welfare.
              </p>
            </div>
            <div className="bg-card rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
              <h3 className="text-xl font-bold mb-4 text-foreground">Applied Econometrics</h3>
              <p className="text-foreground">
                Developing and applying econometric methods to analyze causal relationships and policy effects in
                various economic contexts.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
