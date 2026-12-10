
export default function DoctorSection() {
    return (
        <section
            id="doctors"
            className="w-full scroll-mt-28 overflow-hidden bg-[#F5F8FA] px-5 py-20"
        >
            <div className="mx-auto max-w-[1380px]">

                {/* Doctor Heading */}
                <div className="mb-14 text-center">
                    <span className="text-sm font-bold uppercase tracking-[4px] text-[#16A34A]">
                        Meet Our Doctor
                    </span>

                    <h2 className="mt-4 text-3xl font-extrabold text-[#102A43] md:text-5xl">
                        Dedicated to Creating Healthy Smiles
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#64748b]">
                        Compassionate dental care with a focus on comfort, trust,
                        and healthy smiles for every family.
                    </p>
                </div>

                {/* Full Width Doctor Profile */}
                <div className="group grid overflow-hidden rounded-[32px] bg-white shadow-[0_20px_60px_rgba(16,42,67,0.10)] md:min-h-[570px] md:grid-cols-2">

                    {/* Doctor Photo */}
                    <div className="relative min-h-[400px] overflow-hidden bg-[#DFF3E6] md:min-h-[570px]">
                        <img
                            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1200&auto=format&fit=crop"
                            alt="Sample doctor portrait"
                            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute bottom-6 left-6 rounded-2xl border border-white/30 bg-white/90 px-6 py-4 shadow-lg backdrop-blur-md">
                            <p className="text-xs font-bold uppercase tracking-[2px] text-[#16A34A]">
                                JP Dental Care
                            </p>
                            <p className="mt-1 text-lg font-bold text-[#102A43]">
                                Care for Every Smile
                            </p>
                        </div>
                    </div>

                    {/* Doctor Details */}
                    <div className="relative flex flex-col justify-center overflow-hidden p-8 md:p-14 lg:p-16">
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#E8F6ED] opacity-70 blur-3xl" />

                        <div className="relative">
                            <span className="inline-flex items-center gap-2 rounded-full bg-[#E8F6ED] px-5 py-2 text-xs font-bold uppercase tracking-[2px] text-[#16A34A]">
                                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                                Our Dental Specialist
                            </span>

                            <h3 className="mt-7 text-4xl font-extrabold leading-tight text-[#102A43] md:text-5xl">
                                Dr. Doctor Name
                            </h3>

                            <p className="mt-4 text-lg font-semibold text-[#16A34A]">
                                BDS | Dental Surgeon
                            </p>

                            <div className="my-8 h-1.5 w-20 rounded-full bg-gradient-to-r from-[#16A34A] to-[#A7E5BC]" />

                            <p className="text-base leading-8 text-[#64748b] md:text-lg">
                                Dedicated to providing gentle and comfortable dental
                                care. Focused on helping children and families maintain
                                healthy smiles through personalized attention and
                                modern dental care.
                            </p>

                            <div className="mt-9 flex flex-wrap gap-3">
                                <span className="rounded-full border border-[#DCEFE3] bg-[#F5FBF7] px-5 py-3 text-sm font-semibold text-[#102A43]">
                                    Family Dentistry
                                </span>

                                <span className="rounded-full border border-[#DCEFE3] bg-[#F5FBF7] px-5 py-3 text-sm font-semibold text-[#102A43]">
                                    Pediatric Dental Care
                                </span>
                            </div>

                            <p className="mt-8 text-xs italic text-[#94a3b8]">
                                Sample doctor details – replace with actual clinic information.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Vision & Mission - Vertical Timeline */}
                <section className="mt-20 overflow-hidden rounded-[30px] bg-[#102A43] px-7 py-12 md:px-16 md:py-16">

                    <div className="mb-12 text-center">
                        <span className="text-sm font-bold uppercase tracking-[4px] text-[#65D995]">
                            What Guides Us
                        </span>

                        <h3 className="mt-4 text-3xl font-extrabold text-white md:text-4xl">
                            Our Vision & Mission
                        </h3>

                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300">
                            Our commitment to building healthy smiles and creating
                            positive dental experiences.
                        </p>
                    </div>

                    <div className="mx-auto max-w-4xl">

                        {/* Vision */}
                        <div className="relative flex gap-5 md:gap-9">
                            <div className="flex shrink-0 flex-col items-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#65D995] bg-[#16A34A] text-lg font-extrabold text-white shadow-lg shadow-green-900/30 md:h-[72px] md:w-[72px] md:text-xl">
                                    01
                                </div>

                                <div className="my-3 w-[2px] flex-1 bg-gradient-to-b from-[#65D995] to-[#16A34A]" />
                            </div>

                            <div className="pb-12 pt-2">
                                <span className="text-xs font-bold uppercase tracking-[3px] text-[#65D995]">
                                    Our Vision
                                </span>

                                <h4 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">
                                    A Brighter Future for Every Smile
                                </h4>

                                <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
                                    To create a future where every child and family
                                    enjoys healthy smiles, positive dental experiences,
                                    and lifelong oral health.
                                </p>

                                <div className="mt-5 h-1 w-16 rounded-full bg-[#16A34A]" />
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="relative flex gap-5 md:gap-9">
                            <div className="flex shrink-0 flex-col items-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#65D995] bg-[#16A34A] text-lg font-extrabold text-white shadow-lg shadow-green-900/30 md:h-[72px] md:w-[72px] md:text-xl">
                                    02
                                </div>
                            </div>

                            <div className="pt-2">
                                <span className="text-xs font-bold uppercase tracking-[3px] text-[#65D995]">
                                    Our Mission
                                </span>

                                <h4 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">
                                    Care With Compassion
                                </h4>

                                <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300 md:text-base">
                                    To provide quality, gentle, and patient-focused
                                    dental care using modern techniques while making
                                    every visit comfortable and welcoming.
                                </p>

                                <div className="mt-5 h-1 w-16 rounded-full bg-[#16A34A]" />
                            </div>
                        </div>

                    </div>
                </section>
            </div>
        </section>
    );
}
