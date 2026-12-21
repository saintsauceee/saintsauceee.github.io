type Education = {
    school: string;
    degree: string;
    period: string;
}

type Experience = {
    company: string;
    role: string;
    period: string;
    description?: string;
}

type Publication = {
    title: string;
    authors: string[];
    venue: string;
    year: string;
    links: { label: string; href: string }[];
}

type Award = {
    title: string;
    year: string;
}
