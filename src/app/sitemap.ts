import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://futbolvisual.com";
    const now = new Date();

    const routes: Array<{ path: string; priority: number; changeFrequency: "weekly" | "monthly" }> = [
        { path: "/", priority: 1.0, changeFrequency: "weekly" },
        { path: "/mentoria/entrenadores", priority: 0.95, changeFrequency: "weekly" },
        { path: "/jugadores", priority: 0.95, changeFrequency: "weekly" },
        { path: "/mentoria", priority: 0.9, changeFrequency: "weekly" },
        { path: "/mentoria/instituciones", priority: 0.85, changeFrequency: "monthly" },
        { path: "/cursos", priority: 0.8, changeFrequency: "weekly" },
        { path: "/packs", priority: 0.8, changeFrequency: "weekly" },
        { path: "/recursos", priority: 0.7, changeFrequency: "monthly" },
        { path: "/blog", priority: 0.75, changeFrequency: "weekly" },
        { path: "/sobre-mi", priority: 0.7, changeFrequency: "monthly" },
        { path: "/contacto", priority: 0.85, changeFrequency: "monthly" },
        { path: "/faq", priority: 0.6, changeFrequency: "monthly" },
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
