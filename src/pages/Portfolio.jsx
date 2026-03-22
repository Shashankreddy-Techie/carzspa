import React from "react";
import { Typography, Card, CardBody, CardHeader, Button } from "@material-tailwind/react";
import { Footer } from "@/widgets/layout";

export function Portfolio() {
  const portfolioItems = [
    {
      title: "Luxury Sedan Restoration",
      category: "Full Detail",
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "A complete interior and exterior restoration for a classic luxury sedan, featuring ceramic coating and leather conditioning."
    },
    {
      title: "Sport SUV Ceramic Protection",
      category: "Ceramic Coating",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Applied 9H ceramic coating to this high-performance SUV for long-lasting gloss and hydrophobic protection."
    },
    {
      title: "Premium Paint Correction",
      category: "Paint Correction",
      image: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Removed years of swirl marks and scratches, restoring the depth and clarity of the original paintwork."
    },
    {
      title: "Exotic Car Interior Detailing",
      category: "Interior Detail",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Deep steam cleaning and precision detailing for a supercar interior, ensuring every corner is spotless."
    },
    {
      title: "Fleet Maintenance Program",
      category: "Commercial",
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Ongoing detailing and protection for a fleet of high-end corporate vehicles, maintaining professional image."
    },
    {
      title: "Convertible Top Restoration",
      category: "Specialized Care",
      image: "https://images.unsplash.com/photo-1542362567-b05503f3f7f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Cleaning and UV protection treatment for a luxury convertible soft top, preventing fading and damage."
    }
  ];

  return (
    <>
      <div className="relative flex h-[480px] content-center items-center justify-center pt-16 pb-32">
        <div className="absolute top-0 h-full w-full bg-[url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
        <div className="absolute top-0 h-full w-full bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        <div className="max-w-8xl container relative mx-auto">
          <div className="flex flex-wrap items-center">
            <div className="ml-auto mr-auto w-full px-4 text-center lg:w-8/12 pt-36">
              <Typography variant="h1" color="white" className="mb-6 font-black text-5xl">
                Our Portfolio
              </Typography>
              <Typography variant="lead" color="white" className="opacity-90">
                Witness the transformation of precision and passion. Explore our finest work and discover why we are the leaders in premium car care.
              </Typography>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-gray-50 py-24 px-4">
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <Typography variant="h2" color="blue-gray" className="mb-4">
              Featured Projects
            </Typography>
            <Typography variant="lead" className="mx-auto max-w-2xl text-gray-600">
              Each project represents our commitment to excellence and attention to every detail.
            </Typography>
          </div>
          
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.map((item, index) => (
              <Card key={index} className="overflow-hidden shadow-xl transition-all hover:scale-[1.02]">
                <CardHeader floated={false} shadow={false} className="relative h-64 m-0 rounded-none">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute bottom-4 left-4">
                    <span className="rounded-full bg-blue-500 px-3 py-1 text-xs font-bold text-white uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </CardHeader>
                <CardBody className="p-6">
                  <Typography variant="h5" color="blue-gray" className="mb-2">
                    {item.title}
                  </Typography>
                  <Typography className="mb-4 font-normal text-gray-600">
                    {item.description}
                  </Typography>
                  <Button variant="outlined" size="sm" color="blue">
                    View Details
                  </Button>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <Typography variant="h3" color="blue-gray" className="mb-6">
            Ready for your car's transformation?
          </Typography>
          <Typography variant="lead" className="mb-8 text-gray-600">
            Contact us today to schedule your premium detailing session.
          </Typography>
          <Button size="lg" color="blue" className="rounded-full">
            Book an Appointment
          </Button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Portfolio;
