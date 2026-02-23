import { projectsApi } from "@/lib/api";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProjectDetailPageProps {
  params: { slug: string };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  let project;

  try {
    project = await projectsApi.getBySlug(params.slug);
  } catch {
    notFound();
  }

  if (!project) return notFound();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative bg-neutral-900 py-24 md:py-32">
        <div className="container-wide px-6 md:px-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>

          <p className="mt-8 text-sm font-medium uppercase tracking-[0.3em] text-primary-400">
            {project.category}
          </p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white md:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-neutral-300">
            {project.description}
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid gap-16 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Main image placeholder */}
              <div className="aspect-video w-full bg-neutral-200">
                <div className="flex h-full items-center justify-center text-neutral-400">
                  <span>Project Cover Image</span>
                </div>
              </div>

              <div className="mt-10">
                <h2 className="heading-md text-neutral-900">
                  About This Project
                </h2>
                <p className="text-body mt-4">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Gallery */}
              {project.images && project.images.length > 0 && (
                <div className="mt-12">
                  <h3 className="heading-md text-neutral-900">Gallery</h3>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {project.images.map((img, index) => (
                      <div
                        key={index}
                        className="aspect-[4/3] bg-neutral-200"
                      >
                        <div className="flex h-full items-center justify-center text-neutral-400">
                          <span className="text-sm">Image {index + 1}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-6 border border-neutral-200 p-8">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-neutral-900">
                  Project Details
                </h3>

                {project.client && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                      Client
                    </p>
                    <p className="mt-1 text-neutral-900">{project.client}</p>
                  </div>
                )}

                {project.location && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                      Location
                    </p>
                    <p className="mt-1 text-neutral-900">{project.location}</p>
                  </div>
                )}

                {project.projectYear && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                      Year
                    </p>
                    <p className="mt-1 text-neutral-900">{project.projectYear}</p>
                  </div>
                )}

                {project.area && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                      Area
                    </p>
                    <p className="mt-1 text-neutral-900">
                      {project.area.toLocaleString()} m&sup2;
                    </p>
                  </div>
                )}

                <div>
                  <p className="text-xs font-medium uppercase tracking-widest text-neutral-400">
                    Category
                  </p>
                  <p className="mt-1 text-neutral-900">{project.category}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
