// import { Link } from "react-router-dom";
// import servicesData from "../data/servicesData";
// import SEO from "../components/SEO";

// export default function ServicesPage() {
//   return (
//     <>
//       <SEO
//         title="Our Services | Technology & Digital Solutions | ZeGenX"
//         description="Explore ZeGenX services, including web development, mobile apps, AI automation, UI/UX design, ERP, LMS, software testing, and digital marketing."
//         path="/services"
//       />

//       <main className="min-h-screen bg-white">
//         {/* Hero section */}
//         <section className="bg-gradient-to-br from-blue-50 via-white to-orange-50 px-6 py-16 md:py-24">
//           <div className="mx-auto max-w-7xl">
//             <div className="max-w-3xl">
//               <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
//                 What We Do
//               </p>

//               <h1 className="text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
//                 Technology &amp; Digital Solutions for Growing Businesses
//               </h1>

//               <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 md:text-lg">
//                 Explore our technology services designed to help businesses
//                 build digital products, improve operations, automate workflows,
//                 and create better customer experiences.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-4">
//                 <Link
//                   to="/contact"
//                   className="inline-flex items-center rounded-full bg-slate-950 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-700"
//                 >
//                   Discuss Your Project
//                   <span className="ml-2" aria-hidden="true">
//                     →
//                   </span>
//                 </Link>

//                 <Link
//                   to="/work"
//                   className="inline-flex items-center rounded-full border border-slate-300 px-7 py-3.5 font-semibold text-slate-800 transition hover:border-blue-500 hover:text-blue-700"
//                 >
//                   View Our Work
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Services listing */}
//         <section className="px-6 py-16 md:py-20">
//           <div className="mx-auto max-w-7xl">
//             <div className="mb-10 max-w-2xl">
//               <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">
//                 Explore Our Services
//               </h2>

//               <p className="mt-4 leading-7 text-slate-600">
//                 Find the right solution for your business goals and explore the
//                 services we offer.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
//               {servicesData.map((service) => (
//                 <article
//                   key={service.slug}
//                   className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
//                 >
//                   {service.heroImage && (
//                     <Link
//                       to={`/services/${service.slug}`}
//                       aria-label={`Explore ${service.highlight || service.title}`}
//                       className="block overflow-hidden bg-slate-100"
//                     >
//                       <img
//                         src={service.heroImage}
//                         alt={service.highlight || service.title}
//                         loading="lazy"
//                         className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
//                       />
//                     </Link>
//                   )}

//                   <div className="flex flex-1 flex-col p-6">
//                     <h2 className="text-xl font-semibold leading-snug text-slate-900">
//                       {service.title} {service.highlight}
//                     </h2>

//                     <p className="mt-3 line-clamp-3 leading-7 text-slate-600">
//                       {service.description}
//                     </p>

//                     {service.features?.length > 0 && (
//                       <ul className="mt-5 space-y-2">
//                         {service.features.slice(0, 3).map((feature) => (
//                           <li
//                             key={feature}
//                             className="flex items-start gap-2 text-sm text-slate-600"
//                           >
//                             <span
//                               className="mt-0.5 font-semibold text-blue-600"
//                               aria-hidden="true"
//                             >
//                               ✓
//                             </span>
//                             <span>{feature}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     )}

//                     <div className="mt-auto pt-6">
//                       <Link
//                         to={`/services/${service.slug}`}
//                         className="inline-flex items-center font-semibold text-blue-700 transition hover:text-blue-900"
//                       >
//                         Explore Service
//                         <span className="ml-2" aria-hidden="true">
//                           →
//                         </span>
//                       </Link>
//                     </div>
//                   </div>
//                 </article>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Final CTA */}
//         <section className="px-6 pb-16 md:pb-20">
//           <div className="mx-auto max-w-7xl rounded-3xl bg-slate-950 px-6 py-12 text-white md:px-12 md:py-16">
//             <h2 className="max-w-2xl text-3xl font-semibold md:text-4xl">
//               Have a project in mind?
//             </h2>

//             <p className="mt-4 max-w-2xl leading-7 text-slate-300">
//               Tell us what you want to build, improve, or automate. Let's
//               discuss a solution that fits your business requirements.
//             </p>

//             <Link
//               to="/contact"
//               className="mt-7 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-blue-100"
//             >
//               Contact ZeGenX
//               <span className="ml-2" aria-hidden="true">
//                 →
//               </span>
//             </Link>
//           </div>
//         </section>
//       </main>
//     </>
//   );
// }
