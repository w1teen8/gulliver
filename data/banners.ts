export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  gradient: string;
  href: string;
  cta: string;
}

export const banners: Banner[] = [
  {
    id: "banner-fest",
    title: "Літній фестиваль просто неба",
    subtitle: "12–14 липня · маркет, музика, майстер-класи",
    gradient: "linear-gradient(135deg, hsl(38 85% 42%) 0%, hsl(20 75% 48%) 100%)",
    href: "/news/news-summer-fest",
    cta: "Детальніше",
  },
  {
    id: "banner-brocard",
    title: "До -40% на парфумерію",
    subtitle: "BROCARD · 1 поверх",
    gradient: "linear-gradient(135deg, hsl(330 55% 30%) 0%, hsl(20 70% 45%) 100%)",
    href: "/promotions",
    cta: "Дивитись акції",
  },
  {
    id: "banner-bowling",
    title: "Happy Hours у Gulliver Bowling",
    subtitle: "-30% на доріжки з 10:00 до 15:00",
    gradient: "linear-gradient(135deg, hsl(260 60% 26%) 0%, hsl(260 55% 48%) 100%)",
    href: "/promotions",
    cta: "Дивитись акції",
  },
  {
    id: "banner-cinema",
    title: "Dolby Atmos у кінотеатрі «Оскар»",
    subtitle: "7–8 поверх · нове звукове обладнання",
    gradient: "linear-gradient(135deg, hsl(222 60% 14%) 0%, hsl(205 70% 40%) 100%)",
    href: "/news/news-cinema-atmos",
    cta: "Читати новину",
  },
];
