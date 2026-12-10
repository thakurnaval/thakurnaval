import React from 'react';
import SimplePage from '../../components/SimplePage';
import { BookOpen } from 'lucide-react';

const BookSummaries: React.FC = () => {
  return (
    <SimplePage reading={false} 
      title="Book Summaries & Reading List" 
      subtitle="Curated notes from influential books in tech, leadership, and business."
      illustration="cartoon-reading"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
         {[
           {
             title: "The Phoenix Project: A Novel About IT, DevOps, and Helping Your Business Win",
             author: "Gene Kim, Kevin Behr, and George Spafford",
             desc: "A story of a fictional company struggling with IT problems — late projects, poor quality, and low morale. The IT manager discovers the DevOps movement and transforms his team. An engaging, practical introduction to DevOps principles including continuous delivery, automation, and collaboration.",
             cover: "/assets/img/gallery/The-Phoenix-Project.webp"
           },
           {
             title: "Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation",
             author: "Jez Humble and David Farley",
             desc: "A comprehensive guide to continuous delivery — the key DevOps practice that enables teams to release software rapidly and reliably. Covers the entire delivery pipeline from version control to deployment, and discusses the cultural, organizational, and technical challenges of getting there.",
             cover: "/assets/img/gallery/Continuous-Delivery.jpeg"
           },
           {
             title: "The DevOps Handbook: How to Create World-Class Agility, Reliability, and Security in Technology Organizations",
             author: "Gene Kim, Jez Humble, Patrick Debois, and John Willis",
             desc: "A comprehensive guide to DevOps covering principles, practices, and real-world case studies. Topics include continuous delivery, automation, monitoring, and culture change — with practical advice for implementing DevOps and achieving faster time to market and higher quality.",
             cover: "/assets/img/gallery/The-DevOps-Handbook.jpg"
           },
           {
             title: "Site Reliability Engineering: How Google Runs Production Systems",
             author: "Betsy Beyer, Chris Jones, Jennifer Petoff, and Niall Richard Murphy",
             desc: "Essays from Google's SRE team covering incident response, monitoring, automation, and capacity planning. Practical advice for running reliable, scalable systems and an inside look at the SRE culture that underpins Google's infrastructure.",
             cover: "/assets/img/gallery/SRE.jpg"
           },
           {
             title: "DevOps for Dummies",
             author: "Emily Freeman",
             desc: "A beginner's guide to DevOps — continuous integration, continuous delivery, infrastructure as code, and monitoring — in an accessible and engaging way. A good starting point for anyone new to DevOps or looking to refresh the fundamentals.",
             cover: "/assets/img/gallery/devops-for-dummies.jpg"
           },
           {
             title: "Effective DevOps: Building a Culture of Collaboration, Affinity, and Tooling at Scale",
             author: "Jennifer Davis and Ryn Daniels",
             desc: "Focuses on the cultural and organizational side of DevOps — communication, feedback, empathy, and team structure. Real-world examples and case studies for building a high-performing DevOps culture.",
             cover: "/assets/img/gallery/Effective-DevOps.jpg"
           },
           {
             title: "Release It!: Design and Deploy Production-Ready Software",
             author: "Michael T. Nygard",
             desc: "A guide to building and deploying production-ready software covering reliability, scalability, and fault tolerance. Practical advice for designing systems that survive network failures, database problems, and the chaos of real production environments.",
             cover: "/assets/img/gallery/release-it.jpg"
           },
           {
             title: "Accelerate: The Science of Lean Software and DevOps",
             author: "Nicole Forsgren, Jez Humble, and Gene Kim",
             desc: "Based on multi-year research into DevOps practices and organizational performance. Provides data-driven insights and practical advice for building high-performing technology organizations — covering continuous delivery, automation, culture change, and measurement.",
             cover: "/assets/img/gallery/accelerate-devops.jpg"
           },
           {
             title: "Docker Deep Dive",
             author: "Nigel Poulton",
             desc: "A comprehensive guide to Docker covering container fundamentals, architecture, networking, storage, and security. Practical examples for using Docker in production environments.",
             cover: "/assets/img/gallery/docker-deep-dive.webp"
           },
           {
             title: "Kubernetes: Up and Running: Dive into the Future of Infrastructure",
             author: "Kelsey Hightower, Brendan Burns, and Joe Beda",
             desc: "A comprehensive guide to Kubernetes covering architecture, deployment, scaling, networking, and security. Practical examples for using Kubernetes in production — from the people who built it.",
             cover: "/assets/img/gallery/Kubernetes-UpandRunning.jpg"
           },
           {
             title: "The Site Reliability Workbook: Practical Ways to Implement SRE",
             author: "Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara, and Stephen Thorne",
             desc: "A hands-on companion to the original SRE book, providing practical examples and concrete ways to implement SRE principles across different organizational contexts.",
             cover: "/assets/img/gallery/SRE-WorkBook.jpg"
           },
           {
             title: "Seeking SRE: Conversations About Running Production Systems at Scale",
             author: "David N. Blank-Edelman",
             desc: "A diverse collection of perspectives on SRE — exploring how different organizations adapt and apply reliability engineering to their unique challenges.",
             cover: "/assets/img/gallery/seeking-sre.webp"
           },
           {
             title: "Chaos Engineering: System Resiliency in Practice",
             author: "Casey Rosenthal and Nora Jones",
             desc: "The definitive guide to Chaos Engineering — building resilient systems by proactively injecting failure to understand how systems actually behave under stress.",
             cover: "/assets/img/gallery/chaos-engineering.jpg"
           },
           {
             title: "The Unicorn Project: A Novel about Developers, Digital Disruption, and Thriving in the Age of Data",
             author: "Gene Kim",
             desc: "The developer's-eye sequel to The Phoenix Project, built around five ideals: locality and simplicity, focus and flow, improving daily work, psychological safety, and customer focus.",
             cover: "/assets/img/gallery/The-Unicorn-Project.jpg"
           },
           {
             title: "The DevOps Adoption Playbook: A Guide to Adopting DevOps in a Multi-Speed IT Enterprise",
             author: "Sanjeev Sharma",
             desc: "A practical guide to rolling out DevOps in a large enterprise where fast-moving and legacy systems have to coexist.",
             cover: "/assets/img/gallery/the-devops-adoption-playbook.jpg"
           },
           {
             title: "Infrastructure as Code: Dynamic Systems for the Cloud Age",
             author: "Kief Morris",
             desc: "Patterns and practices for defining, testing and changing infrastructure as code, so environments stay consistent as they grow.",
             cover: "/assets/img/gallery/infrastructure-as-code.jpeg"
           },
           {
             title: "Building Secure and Reliable Systems: Best Practices for Designing, Implementing, and Maintaining Systems",
             author: "Heather Adkins, Betsy Beyer, Paul Blankinship, Piotr Lewandowski, Ana Oprea and Adam Stubblefield",
             desc: "Google's SRE and security teams on why security and reliability are one design problem, from least privilege to recovery planning.",
             cover: "/assets/img/gallery/building-secure-and-reliable-systems.jpeg"
           },
           {
             title: "Clean Architecture: A Craftsman's Guide to Software Structure and Design",
             author: "Robert C. Martin",
             desc: "The principles behind structures that keep business rules independent of frameworks, databases and UI, so systems stay cheap to change.",
             cover: "/assets/img/gallery/Clean-Architecture.jpg"
           },
           {
             title: "Patterns of Enterprise Application Architecture",
             author: "Martin Fowler",
             desc: "The classic catalogue of patterns for layering, domain logic, data access and concurrency in business applications.",
             cover: "/assets/img/gallery/Patterns-of-Enterprise-Application-Architecture.jpg"
           },
           {
             title: "Monolith to Microservices: Evolutionary Patterns to Transform Your Monolith",
             author: "Sam Newman",
             desc: "How to break a monolith apart a step at a time, including when not to, with patterns for splitting code and data safely.",
             cover: "/assets/img/gallery/Monolith-to-MicroServices.jpg"
           },
           {
             title: "The Goal: A Process of Ongoing Improvement",
             author: "Eliyahu M. Goldratt and Jeff Cox",
             desc: "A novel about a failing factory that introduces the Theory of Constraints: find the bottleneck, and improve the whole system around it.",
             cover: "/assets/img/gallery/The-Goal.jpg"
           },
           {
             title: "What Is This Thing Called Theory of Constraints and How Should It Be Implemented?",
             author: "Eliyahu M. Goldratt",
             desc: "Goldratt's short, direct explanation of the Theory of Constraints and its five focusing steps.",
             cover: "/assets/img/gallery/Theory-of-Constraints.jpeg"
           },
           {
             title: "The Principles of Product Development Flow: Second Generation Lean Product Development",
             author: "Donald G. Reinertsen",
             desc: "An economics-first case for managing queues, batch sizes and cost of delay in product development.",
             cover: "/assets/img/gallery/Flow.jpeg"
           },
           {
             title: "Scrum: The Art of Doing Twice the Work in Half the Time",
             author: "Jeff Sutherland and J.J. Sutherland",
             desc: "The co-creator of Scrum on where it came from and why short cycles, small teams and constant feedback work.",
             cover: "/assets/img/gallery/Scrum-TheArtOfDoingTwiceTheWork.jpg"
           },
           {
             title: "Measure What Matters: OKRs, the Simple Idea That Drives 10x Growth",
             author: "John Doerr",
             desc: "How Objectives and Key Results align teams on a few measurable goals, with examples from Intel, Google and others.",
             cover: "/assets/img/gallery/Measure-What-Matters.jpeg"
           },
           {
             title: "Leading Change",
             author: "John P. Kotter",
             desc: "Kotter's eight-stage process for organisational change, from creating urgency to anchoring new approaches in the culture.",
             cover: "/assets/img/gallery/Leading-Change.jpg"
           }
         ].map((book, i) => (
           <div key={i} className="flex flex-col border border-slate-200 dark:border-slate-700 rounded-xl hover:border-secondary transition-all bg-white dark:bg-slate-800 shadow-sm hover:shadow-md overflow-hidden">
              <div className="w-full h-52 bg-slate-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
                {book.cover ? (
                  <img
                    src={book.cover}
                    alt={`Cover of ${book.title}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <BookOpen className="w-12 h-12 text-slate-300" />
                )}
              </div>
              <div className="flex-grow p-5">
                <h3 className="text-base font-bold text-primary dark:text-white mb-1 leading-snug">{book.title}</h3>
                <p className="text-xs font-medium text-secondary-dark dark:text-secondary mb-3">by {book.author}</p>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{book.desc}</p>
              </div>
           </div>
         ))}
      </div>
    </SimplePage>
  );
};

export default BookSummaries;