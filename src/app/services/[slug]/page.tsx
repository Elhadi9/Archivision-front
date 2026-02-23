import { servicesApi } from "@/lib/api";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ServiceDetailPageProps {
  params: { slug: string };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  let service;

  try {
    service = await servicesApi.getBySlug(params.slug);
  } catch {
    notFound();
  }

  if (!service) return notFound();

  return (
    <div className="pt-20">
      <section className="section-padding bg-neutral-50">
        <div className="container-wide">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Link>

          <h1 className="heading-xl mt-8 text-neutral-900">{service.title}</h1>
          <p className="text-body mt-4 max-w-3xl">
            {service.fullDescription || service.description}
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-wide text-center">
          <h2 className="heading-md text-neutral-900">
            Interested in this service?
          </h2>
          <p className="text-body mx-auto mt-4 max-w-xl">
            Get in touch with our team to discuss how we can help with your
            project.
          </p>
          <Link href="/contact" className="btn-primary mt-8">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
