import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

const cvPath = "/CV/CV_Mengshan_Zhao.pdf"

export default function CVPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Curriculum Vitae</h1>
          <div className="mt-8">
            <Button asChild className="bg-[#FFC107] hover:bg-[#FFA000] text-black px-6 py-2 rounded-full font-semibold transition-colors">
              <a href={cvPath} download>
                <Download className="mr-2 h-4 w-4" /> Download CV
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CV Content */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-md p-8">
            {/* Personal Info */}
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-gray-800">Mengshan Zhao</h2>
              <div className="grid md:grid-cols-2 gap-4 text-gray-600">
                <div>
                  <p>Postdoctoral Research Associate</p>
                  <p>Department of Pharmacy Practice, College of Pharmacy</p>
                  <p>Purdue University</p>
                </div>
                <div>
                  <p>Email: <a href="mailto:zhao1718@purdue.edu" className="text-blue-600 hover:text-blue-800">zhao1718@purdue.edu</a></p>
                  <p>Phone: (608) 334-7814</p>
                  <p>Website: <a href="https://www.mengshanzhao.com" className="text-blue-600 hover:text-blue-800">www.mengshanzhao.com</a></p>
                </div>
              </div>
            </div>

            {/* Appointment */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Appointment</h3>
              <div className="space-y-2">
                <p className="text-gray-800 font-semibold">Postdoctoral Research Associate, Purdue University <span className="text-gray-600 italic font-normal">2026–Present</span></p>
                <p className="text-gray-600">Department of Pharmacy Practice, College of Pharmacy. Mentor: Serena Jingchuan Guo</p>
              </div>
            </div>

            {/* Education */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Education</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-800 font-semibold">Ph.D., Agricultural Economics, Washington State University, 2026</p>
                  <p className="text-gray-600">Dissertation: <span className="italic">Three Essays on Health, Development, and Environmental Economics</span></p>
                  <p className="text-gray-600">Committee: Seollee Park (chair), Shanthi Manian, Benjamin Cowan, Gregmar I. Galinato</p>
                </div>
                <div>
                  <p className="text-gray-800 font-semibold">M.S., Agricultural and Applied Economics, University of Wisconsin–Madison, 2021</p>
                </div>
                <div>
                  <p className="text-gray-800 font-semibold">B.B.A. (Hons.), Applied Economics, The Chinese University of Hong Kong, Shenzhen, 2019</p>
                </div>
                <div>
                  <p className="text-gray-600 italic">Visiting Programs: University of California, Irvine; London School of Economics and Political Science</p>
                </div>
              </div>
            </div>

            {/* Fields */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Fields</h3>
              <div className="space-y-2">
                <p className="text-gray-800">Development economics; health economics.</p>
                <p className="text-gray-600">Methods: field experiments, causal inference, LLM-based respondent simulation, microsimulation.</p>
              </div>
            </div>

            {/* References */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">References</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Chair: Seollee Park</h4>
                  <p className="text-gray-600 mb-1">Assistant Professor</p>
                  <p className="text-gray-600 mb-1">School of Economic Sciences & Paul G. Allen School for Global Health</p>
                  <p className="text-gray-600 mb-1">Washington State University</p>
                  <p className="text-gray-600 mb-1">2020 NE Wilson Rd, Pullman, WA 99163</p>
                  <p className="text-gray-600 mb-1">Email: <a href="mailto:seollee.park@wsu.edu" className="text-blue-600 hover:text-blue-800">seollee.park@wsu.edu</a></p>
                  <p className="text-gray-600">Phone: 509-335-8521</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Shanthi Manian</h4>
                  <p className="text-gray-600 mb-1">Associate Professor</p>
                  <p className="text-gray-600 mb-1">School of Economic Sciences & Paul G. Allen School for Global Health</p>
                  <p className="text-gray-600 mb-1">Washington State University</p>
                  <p className="text-gray-600 mb-1">Pullman, WA 99163</p>
                  <p className="text-gray-600 mb-1">Email: <a href="mailto:shanthi.manian@wsu.edu" className="text-blue-600 hover:text-blue-800">shanthi.manian@wsu.edu</a></p>
                  <p className="text-gray-600">Phone: 509-335-8739</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Benjamin Cowan</h4>
                  <p className="text-gray-600 mb-1">Professor</p>
                  <p className="text-gray-600 mb-1">School of Economic Sciences</p>
                  <p className="text-gray-600 mb-1">Washington State University</p>
                  <p className="text-gray-600 mb-1">Pullman, WA 99163</p>
                  <p className="text-gray-600 mb-1">Email: <a href="mailto:ben.cowan@wsu.edu" className="text-blue-600 hover:text-blue-800">ben.cowan@wsu.edu</a></p>
                  <p className="text-gray-600">Phone: 509-335-2184</p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Gregmar I. Galinato</h4>
                  <p className="text-gray-600 mb-1">Professor</p>
                  <p className="text-gray-600 mb-1">School of Economic Sciences</p>
                  <p className="text-gray-600 mb-1">Washington State University</p>
                  <p className="text-gray-600 mb-1">Pullman, WA 99163</p>
                  <p className="text-gray-600 mb-1">Email: <a href="mailto:ggalinato@wsu.edu" className="text-blue-600 hover:text-blue-800">ggalinato@wsu.edu</a></p>
                  <p className="text-gray-600">Phone: 509-335-6382</p>
                </div>
              </div>
            </div>

            {/* Field Experience */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Field Experience</h3>
              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-gray-800">Gombe State, Nigeria <span className="text-gray-600 italic font-normal">2023–Present</span></h4>
                <p className="text-gray-600">
                  Randomized trial of PM+ within community-based malnutrition treatment, with the NGO Taimaka (PI: Seollee Park). The trial screened more than 5,400 caregivers and enrolled 790 caregiver–child pairs at five outpatient clinics.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                  <li>Contributed to survey design and developed an audio self-interview module, recorded in Hausa, for questions on intimate partner violence</li>
                  <li>Conducted endline field training of enumerators</li>
                  <li>Drafted the analysis code for the impact evaluation</li>
                </ul>
              </div>
            </div>

            {/* Research Experience */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">
                Research Experience
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-800">Research Assistant to Seollee Park, Washington State University <span className="text-gray-600 italic">2023–2026</span></p>
                </div>
                <div>
                  <p className="text-gray-800">Research Assistant to Jake Wagner, Washington State University <span className="text-gray-600 italic">2022</span></p>
                </div>
              </div>
            </div>

            {/* Grant */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Grant</h3>
              <div className="space-y-2">
                <h4 className="text-lg font-semibold text-gray-800">Addressing Maternal Mental Health and Child Undernutrition in Nigeria through Psychological Support <span className="text-gray-600 italic font-normal">2023–2025</span></h4>
                <p className="text-gray-600">Center for Effective Global Action (CEGA), UC Berkeley, $75,000. Lead PI: Seollee Park; Role: <span className="italic">Additional Investigator</span>.</p>
              </div>
            </div>

            {/* Teaching Experience */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">
                Teaching Experience
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Instructor, Washington State University (online) <span className="text-gray-600 italic">Jan 2025 – Jan 2026</span></h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>ECONS 320: Money and Banking — Course evaluations: 4.5/5</li>
                    <li>ECONS 323: Labor Economics — Course evaluations: 4.5/5</li>
                    <li>ECONS 335: Business Finance</li>
                    <li>ECONS 426: Transportation Economics and Supply Chain Analysis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Teaching Assistant, Washington State University <span className="text-gray-600 italic">Fall 2021</span></h4>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>ECONS 101: Fundamentals of Microeconomics</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Conference Presentations */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Conference Presentations</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">When the Worst Compete: Strategic Responses to Environmental Protection Interviews in China</h4>
                  <div className="ml-4">
                    <p className="text-gray-600 italic mb-1">2025: Association of Environmental and Resource Economists (AERE, May), Western Economic Association International (WEAI, June), WSU Student Seminar (Nov), selected for presentation at 2025 AAEA Annual Meeting</p>
                    <p className="text-gray-600 italic">2024: Northwest Development Workshop (June 2024)</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">Optimal Pricing Policies for Campus Parking</h4>
                  <div className="ml-4">
                    <p className="text-gray-600 italic">Region 10 Transportation Conference (Oct 2022)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Awards & Fellowships */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Awards & Fellowships</h3>
              <div className="space-y-2">
                <p className="text-gray-800">Felloni, Giorgio, and Luisa SES Fellowship, Washington State University</p>
              </div>
            </div>

            {/* Professional Service */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Professional Service</h3>
              <div className="space-y-2">
                <p className="text-gray-800"><span className="font-semibold">Session Chair</span> — AERE, WEAI <span className="text-gray-600 italic">2025</span></p>
                <p className="text-gray-800"><span className="font-semibold">Media Team Leader</span> — Committee on Women in Agricultural Economics (CWAE)</p>
              </div>
            </div>

            {/* Research */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6 pb-2 border-b border-gray-200 text-gray-800">Research</h3>

              {/* Job Market Paper */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Job Market Paper</h4>
                <div className="space-y-4">
                  <h5 className="text-lg font-semibold text-gray-800">When the Worst Compete: Strategic Responses to Environmental Protection Interviews in China</h5>
                  <p className="text-gray-600 italic">Single-authored</p>
                  <p className="text-gray-600">
                    China's Environmental Protection Interviews publicly summon the leaders of cities with poor air-quality rankings. Using high-frequency air-quality data and a staggered difference-in-differences design, I show that cities respond to the risk of being interviewed, not only to the interview itself: at-risk cities reduce PM2.5 by about 12.5 μg/m³, more than twice the 5.5 μg/m³ implied by comparing formally interviewed cities, and the effect peaks at 21.7 μg/m³ in December, around the year-end evaluation. Cities with extensive elite ties concentrate abatement around evaluation windows, while cities near the capital region sustain it through the year. A tournament model that separates the cost of losing rank from the cost of pollution damage explains both patterns.
                  </p>
                </div>
              </div>

              {/* Paper under Revision */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Paper under Revision</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">When Sustainability Shifts the Burden: Agricultural Technology Adoption, Household Wealth, and Female Labor</h5>
                    <p className="text-gray-600 italic mb-2">with Seollee Park, Shanthi Manian, Gregmar I. Galinato, Suzette P. Galinato, Christian Paul L. Fang, Amelia Bello, Shaira Mae C. Calayugan, and Lorna Sister. Revise and resubmit, World Development</p>
                    <p className="text-gray-600">
                      Interventions promoting sustainable agricultural technologies can reshape the gendered division of labor within farm households, yet how these shifts unfold, and whether they improve or worsen productivity, depends on the technologies households adopt. We conduct a randomized controlled trial among 600 vegetable farming households in the Philippines to evaluate the causal impact of organic vegetable technology adoption on crop productivity and intrahousehold labor allocation. Training and starter kits significantly increased organic technology adoption in both the short and medium run. We do not find any significant treatment effects on the aggregate number of workers or person-days. However, aggregate effects mask wealth-dependent heterogeneity in female labor. Analyses by baseline wealth suggest that the intervention increased female labor among the wealthiest tertile, driven by time dedicated to fertilizer application. We find no overall effects on crop revenue or farm profitability. These findings highlight how agricultural technology adoption can shift farm labor onto women in wealthier households by changing production processes.
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Papers */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Working Papers</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Maternal Mental Health, Women's Agency, and Child Nutrition: Evidence from a Field Experiment in Nigeria</h5>
                    <p className="text-gray-600 italic mb-2">with Seollee Park and Jennifer Ostrowski</p>
                    <p className="text-gray-600">
                      We embed Problem Management Plus (PM+), a five-week psychological intervention designed by the WHO for delivery by lay health workers, in community-based treatment of severe acute malnutrition in Gombe State, Nigeria, and randomly assign 790 distressed but largely subclinical caregivers to PM+ plus standard treatment or standard treatment alone. PM+ improves maternal mental health by 0.15 SD and children's weight-for-height z-scores by 0.21 SD, and reduces relapse to severe acute malnutrition seven months after treatment by 5.0 percentage points, about half the control mean. Treated caregivers spend about one more hour a day on childcare and report less intimate partner violence (0.14 SD).
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Family Plans and Planning Policy: The Role of Women's Human Capital in Shaping China's Fertility Trends</h5>
                    <p className="text-gray-600 italic mb-2">with Benjamin Cowan</p>
                    <p className="text-gray-600">
                      Using provincial college access at age 17 as an instrument for schooling, we estimate how women's education affects fertility in cohorts exposed to China's One-Child and Second-Child Policies. Each additional year of schooling delays first birth by 0.31 years and lowers fertility by 0.085 children. The decline comes from higher-order births that would violate family-planning rules, which points to policy compliance as the main channel; formal employment and institutional penalties, rather than fines, appear to mediate it.
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Accuracy Can Reward Collapse: A Field Audit of LLM Survey Respondents</h5>
                    <p className="text-gray-600 italic mb-2">with Seollee Park; draft available</p>
                    <p className="text-gray-600">
                      Tests whether LLM-simulated respondents reproduce the follow-up mental health of 642 caregivers in the Nigeria trial. Methods with low average error can still predict improvement for nearly every caregiver (97–99.8%, against 75% observed), so simulators need checks on spread and tails as well as on accuracy.
                    </p>
                  </div>
                </div>
              </div>

              {/* Health AI and Health Policy */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Health AI and Health Policy (Postdoctoral Research)</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Who Buys and Whom It Replaces: A Microsimulation of Financial Return on Ambient AI Scribes</h5>
                    <p className="text-gray-600 italic mb-2">with Yawen Guo, Kai Zheng, and Serena Jingchuan Guo</p>
                    <p className="text-gray-600">
                      Whether buying ambient artificial intelligence scribes pays for a health system is unclear. Our microsimulation follows each license from purchase to use, time saved and cash in an illustrative three-hospital system with 2,100 clinicians, with the time saving fitted to one randomized trial and tested on a second. A system-wide purchase at $215 per clinician per month lost $0.29 million in year 1 and returned $0.85 million net in year 2. Ended human-scribe contracts supplied 80% of the cash returned, so the return rested on the human scribes replaced and the price tier reached.
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">A Minimum AI Use Record for Institutional Governance of Clinical AI</h5>
                    <p className="text-gray-600 italic mb-2">with Serena Jingchuan Guo</p>
                    <p className="text-gray-600">
                      Hospital governance of artificial intelligence (AI) often assumes hospitals can identify when and how AI is used in care, yet records of that use are incomplete. Published governance frameworks often do not require a complete record, and only one of 40 AI policies for hospitals we reviewed does. We propose a minimum AI use record that specifies who records each field and protects clinicians who disclose their own AI use.
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Does AI Research Reach Health-Policy Decisions? A Scoping Review</h5>
                    <p className="text-gray-600 italic mb-2">with Serena Jingchuan Guo</p>
                    <p className="text-gray-600">
                      Many studies now apply artificial intelligence (AI) to population-health questions. Earlier reviews map what AI could do for health policy, and the few that check real use cover seven to ten studies without separating a recommended action from documented use. We map the field and follow the studies that link to policy along the full chain, from a recommended action, to use by a public body, to what followed from that use. Following PRISMA-ScR, we searched six databases (53,241 records) for English-language primary studies published from 2010 to August 2026. Two LLM reviewers screened every title, abstract and full text against written criteria, an LLM judge settled disagreements, and a blind human check agreed with the AI decisions for 70 of 75 papers (κ = 0.87). Of 1,051 eligible studies, 88 met the criteria for a link to policy, and a targeted search of US government AI inventories added 9. Of these 97, 60 recommend a specific action for a public body and 37 document use by one. Few AI studies of population health lead to a documented decision by a public body.
                    </p>
                  </div>
                </div>
              </div>

              {/* Work in Progress */}
              <div className="mb-8">
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Work in Progress</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Next Phase of the Nigeria PM+ Trial</h5>
                    <p className="text-gray-600 italic mb-2">with Seollee Park and Jennifer Ostrowski; in preparation</p>
                    <p className="text-gray-600">
                      We will follow the children beyond the endline survey and estimate spillovers to their siblings. Funding permitting (an application is in progress), we will also test computer-vision anthropometry as a lower-cost way to measure child growth.
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Organic Farming Training, Child Nutrition, and Intra-Household Mechanisms in the Rural Philippines</h5>
                    <p className="text-gray-600 italic mb-2">with Seollee Park, Shanthi Manian, Gregmar I. Galinato, Suzette P. Galinato, Christian Paul L. Fang, Amelia Bello, Shaira Mae C. Calayugan, and Lorna Sister</p>
                    <p className="text-gray-600">
                      Uses household decision-making games to measure bargaining power. Intention-to-treat effects on child anthropometry are not significant; LATE estimates suggest gains among adopting households.
                    </p>
                  </div>
                </div>
              </div>

              {/* Other Work */}
              <div>
                <h4 className="text-lg font-semibold text-gray-800 mb-4">Other Work</h4>
                <div className="space-y-6">
                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">RWD for Clinical Trial Design and Pragmatic Trials</h5>
                    <p className="text-gray-600 italic mb-2">with Jiang Bian, Shu Yang, and Noll Campbell. Chapter 12 in Real-World Data, Real-World Evidence: Health Data Science and AI in Action. Wiley, in preparation</p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Role of Public Sentiment in Evaluating Lockdown Effects on Mobility: An Application of the Natural Language Processing Method</h5>
                    <p className="text-gray-600 italic mb-2">with Xiaorui Qiu, Qinan Lu, Liufang Su, and Guanming Shi</p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">The Impacts of COVID-19 on Containerized Agricultural Exports</h5>
                    <p className="text-gray-600 italic mb-2">with Jake Wagner, Eric Jessup, and Ben Kenner</p>
                  </div>

                  <div>
                    <h5 className="text-lg font-semibold text-gray-800 mb-2">Optimal Pricing Policies for Campus Parking</h5>
                    <p className="text-gray-600 italic mb-2">with Jake Wagner and David Moore</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download CV Button */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Need a printable version?</h2>
          <Button asChild className="bg-[#FFC107] hover:bg-[#FFA000] text-black px-6 py-2 rounded-full font-semibold transition-colors">
            <a href={cvPath} download>
              <Download className="mr-2 h-4 w-4" /> Download Full CV (PDF)
            </a>
          </Button>
        </div>
      </section>
    </div>
  )
}
