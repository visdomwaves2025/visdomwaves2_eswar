"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FeatureItem {
  id: number;
  title: string;
  image: string;
  description: string;
}

interface Feature197Props {
  features?: FeatureItem[];
}

const defaultFeatures: FeatureItem[] = [
  {
    id: 1,
    title: "AI-Powered Learning Feature",
    image: "/images/AI-Powered Learning Feature.png",
    description:
      "Explore the future of education with our AI-powered learning feature. Revolutionizing the learning experience, it tailors lessons, provides instant feedback, and automates administrative tasks. Empowering educators to prioritize teaching and student engagement ensures a personalized and impactful learning journey. Discover the potential of education transformed by artificial intelligence on our website.",
  },
  {
    id: 2,
    title: "10000+ Concepts",
    image: "/images/10,000+ concepts.png",
    description:
      "Our platform, with 10000+ concepts, caters to diverse learners—students, professionals, and knowledge seekers—providing a dynamic learning experience for academic excellence, career growth, and intellectual curiosity.",
  },
  {
    id: 3,
    title: "Dynamic Learning",
    image: "/images/Dynamic Learning.png",
    description:
      "Embark on a dynamic learning adventure with our platform's top-tier content meticulously aligned with CBSE, ICSE, and other syllabus books. Cultivate deep understanding through a harmonious blend of compelling reading materials and engaging visuals. Revolutionize your educational journey, immersing yourself in an enriching and highly effective experience.",
  },
  {
    id: 4,
    title: "Multiple Languages Support",
    image: "/images/Multiple languages support.png",
    description:
      "Break language barriers with our comprehensive multi-language support. Access educational content in multiple languages, making learning accessible to students from diverse linguistic backgrounds. Our platform ensures that language is never a barrier to quality education.",
  },
  {
    id: 5,
    title: "Gamified Education",
    image: "/images/Gamified Learning.png",
    description:
      "Gamified learning seamlessly incorporates gaming elements into education, elevating engagement and motivation. As learners navigate challenges and earn rewards within an interactive environment, it transforms the educational process into an enjoyable and highly effective experience.",
  },
];

const Feature197 = ({ features }: Feature197Props) => {
  const featureList = features || defaultFeatures;
  const [activeTabId, setActiveTabId] = useState<number | null>(1);
  const [activeImage, setActiveImage] = useState(featureList[0].image);

  return (
    <section className="py-32">
      <div className="container mx-auto">
        <div className="mb-12 flex w-full items-start justify-between gap-12">
          <div className="w-full md:w-1/2">
            <Accordion type="single" className="w-full" defaultValue="item-1">
              {featureList.map((tab) => (
                <AccordionItem key={tab.id} value={`item-${tab.id}`}>
                  <AccordionTrigger
                    onClick={() => {
                      setActiveImage(tab.image);
                      setActiveTabId(tab.id);
                    }}
                    className="cursor-pointer py-5 !no-underline transition"
                  >
                    <h6
                      className={`text-xl font-semibold ${tab.id === activeTabId ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {tab.title}
                    </h6>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="mt-3 text-muted-foreground">
                      {tab.description}
                    </p>
                    <div className="mt-4 md:hidden">
                      <div className="relative w-full h-80 rounded-md overflow-hidden">
                        <Image
                          src={tab.image}
                          alt={tab.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="relative m-auto hidden w-1/2 overflow-hidden rounded-xl bg-muted md:block">
            <div className="relative aspect-[4/3] rounded-md overflow-hidden">
              <Image
                src={activeImage}
                alt="Feature preview"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Feature197 };
