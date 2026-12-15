import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';

import Home from './pages/Home';
import CognitiveOps from './pages/CognitiveOps';
import WorkWithMe from './pages/WorkWithMe';
import DevOps from './pages/DevOps';
import SecOps from './pages/SecOps';
import FinOps from './pages/FinOps';
import GenAI from './pages/GenAI';
import Architecture from './pages/Architecture';
import AIinSDLC from './pages/AIinSDLC';
import Talks from './pages/Talks';
import Articles from './pages/Articles';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
import CaseStudies from './pages/CaseStudies';
import Community from './pages/Community';
import NotFound from './pages/NotFound';

// DevOps Subpages
import DevOpsFrameworks from './pages/devops/DevOpsFrameworks';
import DevOpsAssessment from './pages/devops/DevOpsAssessment';
import DevOpsMaturity from './pages/devops/DevOpsMaturity';
import DevOpsPractices from './pages/devops/DevOpsPractices';
import DevOpsTools from './pages/devops/DevOpsTools';
import SRE from './pages/devops/SRE';
import PlatformEngineering from './pages/devops/PlatformEngineering';
import ChaosEngineering from './pages/devops/ChaosEngineering';
import DevOpsRoadmap from './pages/devops/DevOpsRoadmap';

// SecOps Subpages
import CognitiveDevSecOps from './pages/secops/CognitiveDevSecOps';
import SecOpsPractices from './pages/secops/SecOpsPractices';
import DevSecOpsPractices from './pages/secops/DevSecOpsPractices';
import SecOpsPrinciples from './pages/secops/SecOpsPrinciples';
import SecOpsAutomation from './pages/secops/SecOpsAutomation';
import ThreatModelling from './pages/secops/ThreatModelling';
import ContinuousSecurity from './pages/secops/ContinuousSecurity';
import CloudSecurity from './pages/secops/CloudSecurity';
import SastDast from './pages/secops/SastDast';
import ContainerSecurity from './pages/secops/ContainerSecurity';

// Digital Products — DevOps
import DevOpsRoadmapGuide from './pages/devops/DevOpsRoadmapGuide';
import SevenCsDevOps from './pages/devops/SevenCsDevOps';

// Digital Products — FinOps
import FinOps30DayGuide from './pages/finops/FinOps30DayGuide';
import FinOpsCertPrep from './pages/finops/FinOpsCertPrep';

// FinOps Subpages
import FinOpsFramework from './pages/finops/FinOpsFramework';
import CostVisibility from './pages/finops/CostVisibility';
import OptimizationStrategies from './pages/finops/OptimizationStrategies';
import UnitEconomics from './pages/finops/UnitEconomics';
import Forecasting from './pages/finops/Forecasting';
import FinOpsCulture from './pages/finops/FinOpsCulture';

// GenAI Subpages
import GenAIFundamentals from './pages/genai/GenAIFundamentals';
import LLMOps from './pages/genai/LLMOps';
import RAGArchitecture from './pages/genai/RAGArchitecture';
import AIAgents from './pages/genai/AIAgents';
import AIGovernance from './pages/genai/AIGovernance';
import PromptEngineering from './pages/genai/PromptEngineering';

// AI in SDLC Subpages
import Coding from './pages/ai-sdlc/Coding';
import Testing from './pages/ai-sdlc/Testing';
import Requirements from './pages/ai-sdlc/Requirements';
import CodeReview from './pages/ai-sdlc/CodeReview';
import Deployment from './pages/ai-sdlc/Deployment';
import Monitoring from './pages/ai-sdlc/Monitoring';
import AINativeSDLCGuide from './pages/ai-sdlc/AINativeSDLCGuide';
import DevSecOpsPlaybook from './pages/secops/DevSecOpsPlaybook';
import GenAIAdoptionFramework from './pages/genai/GenAIAdoptionFramework';
import IacTemplates from './pages/architecture/IacTemplates';
import DevOpsism from './pages/DevOpsism';
import PremiumReport from './pages/cognitiveops/PremiumReport';
import Resources from './pages/Resources';
import Privacy from './pages/Privacy';
import { ToolkitsIndex, ToolkitPage } from './pages/explore/Toolkits';

// Architecture Subpages
import DesignPatterns from './pages/architecture/DesignPatterns';
import SolidPrinciples from './pages/architecture/SolidPrinciples';
import SystemDesignProcess from './pages/architecture/SystemDesignProcess';
import CloudArchitecture from './pages/architecture/CloudArchitecture';
import DataArchitecture from './pages/architecture/DataArchitecture';
import Microservices from './pages/architecture/Microservices';
import ApiDesign from './pages/architecture/ApiDesign';
import SystemSecurity from './pages/architecture/SystemSecurity';
import TwelveFactor from './pages/architecture/TwelveFactor';
import CodingStandards from './pages/architecture/CodingStandards';
import TOGAF from './pages/architecture/TOGAF';
import ITGovernance from './pages/architecture/ITGovernance';
import SoftwareEngineering from './pages/architecture/SoftwareEngineering';

import Assessments from './pages/Assessments';

// Assessment Pages
import AgileAssessment from './pages/agile/AgileAssessment';
import FinOpsAssessment from './pages/finops/FinOpsAssessment';
import SecOpsAssessment from './pages/secops/SecOpsAssessment';
import GenAIAssessment from './pages/genai/GenAIAssessment';
import WellArchitectedAssessment from './pages/architecture/WellArchitectedAssessment';
import PMAssessment from './pages/pm/PMAssessment';
import CognitiveOpsAssessment from './pages/cognitiveops/CognitiveOpsAssessment';
import CognitiveOpsPlaybook from './pages/cognitiveops/CognitiveOpsPlaybook';
import AgenticDevOps from './pages/cognitiveops/AgenticDevOps';
import AgenticDevOpsPlaybook from './pages/cognitiveops/AgenticDevOpsPlaybook';
import AgenticDevOpsKit from './pages/cognitiveops/AgenticDevOpsKit';
import CognitiveOpsLayer from './pages/cognitiveops/CognitiveOpsLayer';
import Newsletter from './pages/Newsletter';
import NewsletterIssue from './pages/newsletter/NewsletterIssue';

// Explore Subpages
import BookSummaries from './pages/explore/BookSummaries';
import Certifications from './pages/explore/Certifications';
import MentalModels from './pages/explore/MentalModels';
import CognitiveBiases from './pages/explore/CognitiveBiases';
import ModelDetail from './pages/explore/ModelDetail';
import BiasDetail from './pages/explore/BiasDetail';
import ToolSelector from './pages/explore/ToolSelector';

// Article Pages
import CloudComputingFundamentals from './pages/articles/CloudComputingFundamentals';
import GamifyingDevOpsPipeline from './pages/articles/GamifyingDevOpsPipeline';
import SecOpsBridgingTheGap from './pages/articles/SecOpsBridgingTheGap';
import BecomingFinOpsCertifiedPractitioner from './pages/articles/BecomingFinOpsCertifiedPractitioner';
import UnitEconomicsForEngineers from './pages/articles/UnitEconomicsForEngineers';
import LlmopsInPractice from './pages/articles/LlmopsInPractice';
import ThreatModellingInASprint from './pages/articles/ThreatModellingInASprint';
import HiddenCostGoodEnoughCloudArchitecture from './pages/articles/HiddenCostGoodEnoughCloudArchitecture';
import CognitiveopsLayerMisdiagnoses from './pages/articles/CognitiveopsLayerMisdiagnoses';
import AutonomySliderCodingAgents from './pages/articles/AutonomySliderCodingAgents';
import GenaiInOperationsMistakes from './pages/articles/GenaiInOperationsMistakes';
import MeasureDevopsMaturityWithoutGaming from './pages/articles/MeasureDevopsMaturityWithoutGaming';
import FinopsAfterFirstSavingsWin from './pages/articles/FinopsAfterFirstSavingsWin';
import CognitiveDevsecopsSecurityThatReasons from './pages/articles/CognitiveDevsecopsSecurityThatReasons';
import SelfHealingPipelines from './pages/articles/SelfHealingPipelines';
import DevopsToCognitiveops from './pages/articles/DevopsToCognitiveops';
import TeamHealthCheck from './pages/articles/TeamHealthCheck';
import ChoosingAiUseCases from './pages/articles/ChoosingAiUseCases';
import MonthlyFinopsCostReview from './pages/articles/MonthlyFinopsCostReview';
import BetterTechnicalReviewsAndMeetings from './pages/articles/BetterTechnicalReviewsAndMeetings';
import PlatformEngineeringStrategy from './pages/articles/PlatformEngineeringStrategy';
import ArchitectureDecisionRecords from './pages/articles/ArchitectureDecisionRecords';
import BlamelessIncidentReview from './pages/articles/BlamelessIncidentReview';
import ScalingDevSecOpsArticle from './pages/talks/ScalingDevSecOps';
import FinancialImpactCloudNativeArticle from './pages/talks/FinancialImpactCloudNative';
import GenAINewTeamMemberArticle from './pages/talks/GenAINewTeamMember';
import CulturalTransformationDevOpsArticle from './pages/talks/CulturalTransformationDevOps';
import ZeroTrustCloudNativeArticle from './pages/talks/ZeroTrustCloudNative';
import GenAIEnterpriseOperationsPatterns from './pages/talks/GenAIEnterpriseOperationsPatterns';
import CloudFinancialIntelligence from './pages/talks/CloudFinancialIntelligence';
import EnterpriseWideAgility from './pages/talks/EnterpriseWideAgility';
import IacAzurePipelinesTerraformSaltStack from './pages/talks/IacAzurePipelinesTerraformSaltStack';
import DevOpsToCognitiveOps from './pages/talks/DevOpsToCognitiveOps';
import SevenCsOfDevOps from './pages/talks/SevenCsOfDevOps';
import SevenHabitsDevOpsTeams from './pages/talks/SevenHabitsDevOpsTeams';

const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary dark:border-secondary"></div>
  </div>
);

const AppContent: React.FC = () => (
  <Layout>
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cognitiveops" element={<CognitiveOps />} />
        <Route path="/work-with-me" element={<WorkWithMe />} />
        <Route path="/community" element={<Community />} />

        {/* Main Pillars */}
        <Route path="/architecture" element={<Architecture />} />
        <Route path="/devops" element={<DevOps />} />
        <Route path="/secops" element={<SecOps />} />
        <Route path="/finops" element={<FinOps />} />
        <Route path="/genai" element={<GenAI />} />
        <Route path="/ai-sdlc" element={<AIinSDLC />} />

        {/* DevOps Digital Products */}
        <Route path="/devops/roadmap-guide" element={<DevOpsRoadmapGuide />} />
        <Route path="/devops/7cs" element={<SevenCsDevOps />} />

        {/* DevOps Subpages */}
        <Route path="/devops/frameworks" element={<DevOpsFrameworks />} />
        <Route path="/devops/assessment" element={<DevOpsAssessment />} />
        <Route path="/devops/maturity" element={<DevOpsMaturity />} />
        <Route path="/devops/practices" element={<DevOpsPractices />} />
        <Route path="/devops/tools" element={<DevOpsTools />} />
        <Route path="/devops/sre" element={<SRE />} />
        <Route path="/devops/platform-engineering" element={<PlatformEngineering />} />
        <Route path="/devops/chaos-engineering" element={<ChaosEngineering />} />
        <Route path="/devops/roadmap" element={<DevOpsRoadmap />} />

        {/* SecOps Subpages */}
        <Route path="/secops/cognitive-devsecops" element={<CognitiveDevSecOps />} />
        <Route path="/secops/practices" element={<SecOpsPractices />} />
        <Route path="/secops/devsecops-practices" element={<DevSecOpsPractices />} />
        <Route path="/secops/principles" element={<SecOpsPrinciples />} />
        <Route path="/secops/automation" element={<SecOpsAutomation />} />
        <Route path="/secops/threat-modeling" element={<ThreatModelling />} />
        <Route path="/secops/continuous-security" element={<ContinuousSecurity />} />
        <Route path="/secops/cloud-security" element={<CloudSecurity />} />
        <Route path="/secops/sast-dast" element={<SastDast />} />
        <Route path="/secops/container-security" element={<ContainerSecurity />} />

        {/* FinOps Digital Products */}
        <Route path="/finops/30-day-guide" element={<FinOps30DayGuide />} />
        <Route path="/finops/cert-prep" element={<FinOpsCertPrep />} />

        {/* FinOps Subpages */}
        <Route path="/finops/framework" element={<FinOpsFramework />} />
        <Route path="/finops/cost-visibility" element={<CostVisibility />} />
        <Route path="/finops/optimization" element={<OptimizationStrategies />} />
        <Route path="/finops/unit-economics" element={<UnitEconomics />} />
        <Route path="/finops/forecasting" element={<Forecasting />} />
        <Route path="/finops/culture" element={<FinOpsCulture />} />

        {/* GenAI Subpages */}
        <Route path="/genai/fundamentals" element={<GenAIFundamentals />} />
        <Route path="/genai/llmops" element={<LLMOps />} />
        <Route path="/genai/rag" element={<RAGArchitecture />} />
        <Route path="/genai/agents" element={<AIAgents />} />
        <Route path="/genai/governance" element={<AIGovernance />} />
        <Route path="/genai/prompt-engineering" element={<PromptEngineering />} />

        {/* AI in SDLC Subpages */}
        <Route path="/ai-sdlc/coding" element={<Coding />} />
        <Route path="/ai-sdlc/testing" element={<Testing />} />
        <Route path="/ai-sdlc/requirements" element={<Requirements />} />
        <Route path="/ai-sdlc/code-review" element={<CodeReview />} />
        <Route path="/ai-sdlc/deployment" element={<Deployment />} />
        <Route path="/ai-sdlc/monitoring" element={<Monitoring />} />
        <Route path="/ai-sdlc/field-guide" element={<AINativeSDLCGuide />} />
        <Route path="/secops/devsecops-playbook" element={<DevSecOpsPlaybook />} />
        <Route path="/genai/adoption-framework" element={<GenAIAdoptionFramework />} />
        <Route path="/architecture/iac-templates" element={<IacTemplates />} />
        <Route path="/devopsism" element={<DevOpsism />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/cognitiveops/premium-report" element={<PremiumReport />} />

        {/* Architecture Subpages */}
        <Route path="/architecture/design-patterns" element={<DesignPatterns />} />
        <Route path="/architecture/solid-principles" element={<SolidPrinciples />} />
        <Route path="/architecture/system-design-process" element={<SystemDesignProcess />} />
        <Route path="/architecture/cloud-architecture" element={<CloudArchitecture />} />
        <Route path="/architecture/data-architecture" element={<DataArchitecture />} />
        <Route path="/architecture/microservices" element={<Microservices />} />
        <Route path="/architecture/api-design" element={<ApiDesign />} />
        <Route path="/architecture/system-security" element={<SystemSecurity />} />
        <Route path="/architecture/twelve-factor" element={<TwelveFactor />} />
        <Route path="/architecture/coding-standards" element={<CodingStandards />} />
        <Route path="/architecture/togaf" element={<TOGAF />} />
        <Route path="/architecture/it-governance" element={<ITGovernance />} />
        <Route path="/architecture/software-engineering" element={<SoftwareEngineering />} />

        {/* Explore Subpages */}
        <Route path="/talks" element={<Talks />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/explore/books" element={<BookSummaries />} />
        <Route path="/explore/certifications" element={<Certifications />} />
        <Route path="/explore/mental-models" element={<MentalModels />} />
        <Route path="/explore/cognitive-biases" element={<CognitiveBiases />} />
        <Route path="/explore/mental-models/:slug" element={<ModelDetail />} />
        <Route path="/explore/cognitive-biases/:slug" element={<BiasDetail />} />
        <Route path="/explore/tool-selector" element={<ToolSelector />} />
        <Route path="/explore/toolkits" element={<ToolkitsIndex />} />
        <Route path="/explore/toolkits/:slug" element={<ToolkitPage />} />

        {/* Article Pages */}
        <Route path="/articles/cloud-computing-fundamentals" element={<CloudComputingFundamentals />} />
        <Route path="/articles/gamifying-devops-pipeline" element={<GamifyingDevOpsPipeline />} />
        <Route path="/articles/secops-bridging-the-gap" element={<SecOpsBridgingTheGap />} />
        <Route path="/articles/finops-certified-practitioner" element={<BecomingFinOpsCertifiedPractitioner />} />
        <Route path="/articles/unit-economics-for-engineers" element={<UnitEconomicsForEngineers />} />
        <Route path="/articles/llmops-in-practice" element={<LlmopsInPractice />} />
        <Route path="/articles/threat-modelling-in-a-sprint" element={<ThreatModellingInASprint />} />
        <Route path="/articles/hidden-cost-good-enough-cloud-architecture" element={<HiddenCostGoodEnoughCloudArchitecture />} />
        <Route path="/articles/cognitiveops-layer-misdiagnoses" element={<CognitiveopsLayerMisdiagnoses />} />
        <Route path="/articles/autonomy-slider-coding-agents" element={<AutonomySliderCodingAgents />} />
        <Route path="/articles/genai-in-operations-mistakes" element={<GenaiInOperationsMistakes />} />
        <Route path="/articles/measure-devops-maturity-without-gaming" element={<MeasureDevopsMaturityWithoutGaming />} />
        <Route path="/articles/finops-after-first-savings-win" element={<FinopsAfterFirstSavingsWin />} />
        <Route path="/articles/cognitive-devsecops-security-that-reasons" element={<CognitiveDevsecopsSecurityThatReasons />} />
        <Route path="/articles/self-healing-pipelines" element={<SelfHealingPipelines />} />
        <Route path="/articles/devops-to-cognitiveops" element={<DevopsToCognitiveops />} />
        <Route path="/articles/team-health-check" element={<TeamHealthCheck />} />
        <Route path="/articles/choosing-ai-use-cases" element={<ChoosingAiUseCases />} />
        <Route path="/articles/monthly-finops-cost-review" element={<MonthlyFinopsCostReview />} />
        <Route path="/articles/better-technical-reviews-and-meetings" element={<BetterTechnicalReviewsAndMeetings />} />
        <Route path="/articles/platform-engineering-strategy" element={<PlatformEngineeringStrategy />} />
        <Route path="/articles/architecture-decision-records" element={<ArchitectureDecisionRecords />} />
        <Route path="/articles/blameless-incident-review" element={<BlamelessIncidentReview />} />
        <Route path="/talks/scaling-devsecops-enterprise" element={<ScalingDevSecOpsArticle />} />
        <Route path="/talks/financial-impact-cloud-native" element={<FinancialImpactCloudNativeArticle />} />
        <Route path="/talks/genai-new-team-member" element={<GenAINewTeamMemberArticle />} />
        <Route path="/talks/cultural-transformation-devops" element={<CulturalTransformationDevOpsArticle />} />
        <Route path="/talks/zero-trust-cloud-native" element={<ZeroTrustCloudNativeArticle />} />
        <Route path="/talks/genai-enterprise-operations-patterns" element={<GenAIEnterpriseOperationsPatterns />} />
        <Route path="/talks/cloud-financial-intelligence" element={<CloudFinancialIntelligence />} />
        <Route path="/talks/enterprise-wide-agility" element={<EnterpriseWideAgility />} />
        <Route path="/talks/iac-azure-pipelines-terraform-saltstack" element={<IacAzurePipelinesTerraformSaltStack />} />
        <Route path="/talks/devops-to-cognitiveops" element={<DevOpsToCognitiveOps />} />
        <Route path="/talks/7cs-of-devops" element={<SevenCsOfDevOps />} />
        <Route path="/talks/seven-habits-devops-teams" element={<SevenHabitsDevOpsTeams />} />

        {/* Assessments Hub */}
        <Route path="/assessments" element={<Assessments />} />

        {/* Assessment Pages */}
        <Route path="/agile/assessment" element={<AgileAssessment />} />
        <Route path="/finops/assessment" element={<FinOpsAssessment />} />
        <Route path="/secops/assessment" element={<SecOpsAssessment />} />
        <Route path="/genai/assessment" element={<GenAIAssessment />} />
        <Route path="/architecture/assessment" element={<WellArchitectedAssessment />} />
        <Route path="/pm/assessment" element={<PMAssessment />} />
        <Route path="/cognitiveops/assessment" element={<CognitiveOpsAssessment />} />
        <Route path="/cognitiveops/playbook" element={<CognitiveOpsPlaybook />} />
        <Route path="/cognitiveops/agentic-devops" element={<AgenticDevOps />} />
        <Route path="/cognitiveops/agentic-devops/playbook" element={<AgenticDevOpsPlaybook />} />
        <Route path="/cognitiveops/agentic-devops/implementation-kit" element={<AgenticDevOpsKit />} />
        <Route path="/cognitiveops/layers/:slug" element={<CognitiveOpsLayer />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="/newsletter/:slug" element={<NewsletterIssue />} />

        {/* Core Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/contact" element={<Contact />} />

        {/* Anything else: prerendered to 404.html, served by nginx with a 404 status */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  </Layout>
);

export default AppContent;
