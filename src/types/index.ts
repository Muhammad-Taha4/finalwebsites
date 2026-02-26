export interface NavLink {
    label: string;
    href: string;
    dropdown?: NavLink[];
}

export interface Stat {
    value: string;
    label: string;
    color: string;
}

export interface Service {
    title: string;
    description: string;
    icon: string;
    features: string[];
}

export interface Step {
    number: number;
    title: string;
    description: string;
}

export interface Specialty {
    title: string;
    icon: string;
    description: string;
}

export interface BlogPost {
    title: string;
    slug: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
}

export interface Partner {
    name: string;
    logo: string;
}
