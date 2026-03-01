import Link from "next/link";
import Image from "next/image";
import {
  Car,
  FileText,
  History,
  Image as ImageIcon,
  ShoppingCart,
  ArrowRight,
  Star,
} from "lucide-react";
import { directusAPI } from "@/lib/directus";

export default async function HomePage() {
  // Fetch latest posts and cars for the homepage
  let latestPosts = [];
  let latestCars = [];
  let forSaleCars = [];

  try {
    const [postsResponse, carsResponse, forSaleResponse] = await Promise.all([
      directusAPI.getPosts(),
      directusAPI.getCars(),
      directusAPI.getForSaleCars(),
    ]);

    latestPosts = postsResponse.data.slice(0, 3);
    latestCars = carsResponse.data.slice(0, 6);
    forSaleCars = forSaleResponse.data.slice(0, 3);
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  const features = [
    /*{
      icon: FileText,
      title: "Blog bejegyzések",
      description:
        "Oszd meg tapasztalataidat és olvasd mások Mini Cooper élményeit",
      href: "/blog",
    },*/
    {
      icon: History,
      title: "Történelmi tartalmak",
      description: "Fedezd fel a Mini Cooper gazdag történelmét és fejlődését",
      href: "/history",
    },
    /*{
      icon: ImageIcon,
      title: "Autó galéria",
      description: "Nézd meg a közösség tagjainak gyönyörű Mini Cooper autóit",
      href: "/gallery",
    },
    {
      icon: ShoppingCart,
      title: "Eladó autók",
      description: "Találd meg álmaid Mini Cooper autóját vagy add el a tiédet",
      href: "/for-sale",
    },*/
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative text-white py-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/hero.png)" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Mini Coopers Hungary
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
              A Mini Cooper rajongók közösségi oldala Magyarországon. Oszd meg
              szeretetedet és találd meg a tökéletes Mini-t!
            </p>
            {/*
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-white text-mini-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Csatlakozz most</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/gallery"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-mini-green transition-colors duration-200"
              >
                Nézd meg a galériát
              </Link>
            </div>
            */}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Mit találsz nálunk?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Minden, amit egy igazi Mini Cooper rajongónak tudnia kell
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="mini-card p-6 text-center hover:scale-105 transition-transform duration-200"
                >
                  <div className="w-16 h-16 bg-mini-green rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      {/*
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Legfrissebb blog bejegyzések
            </h2>
            <Link
              href="/blog"
              className="text-mini-green hover:text-green-700 font-semibold flex items-center space-x-1"
            >
              <span>Összes bejegyzés</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.length > 0 ? (
              latestPosts.map((post) => (
                <article key={post.id} className="mini-card overflow-hidden">
                  {post.featured_image && (
                    <div className="h-48 bg-gray-200 relative">
                      <Image
                        src={
                          directusAPI.getFileUrl(post.featured_image) ||
                          "/images/hero.png"
                        }
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt || post.content.substring(0, 150)}...
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>
                        {post.author.first_name} {post.author.last_name}
                      </span>
                      <span>
                        {new Date(post.date_created).toLocaleDateString(
                          "hu-HU",
                        )}
                      </span>
                    </div>
                  </div>
                </article>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Még nincsenek blog bejegyzések</p>
              </div>
            )}
          </div>
        </div>
      </section>
      */}

      {/* Latest Cars Section */}
      {/*
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Legfrissebb autók a galériában
            </h2>
            <Link
              href="/gallery"
              className="text-mini-green hover:text-green-700 font-semibold flex items-center space-x-1"
            >
              <span>Teljes galéria</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestCars.length > 0 ? (
              latestCars.map((car) => (
                <div key={car.id} className="mini-card overflow-hidden">
                  {car.images && car.images[0] && (
                    <div className="h-48 bg-gray-200 relative">
                      <Image
                        src={
                          directusAPI.getFileUrl(car.images[0]) ||
                          "/images/hero.png"
                        }
                        alt={car.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {car.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {car.description}
                    </p>
                    <div className="flex justify-between items-center text-sm text-gray-500">
                      <span>
                        {car.model} ({car.year})
                      </span>
                      <span>
                        {car.owner.first_name} {car.owner.last_name}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-12">
                <Car className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">
                  Még nincsenek autók a galériában
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      */}

      {/* For Sale Section */}
      {forSaleCars.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                Eladó Mini Cooper autók
              </h2>
              <Link
                href="/for-sale"
                className="text-mini-green hover:text-green-700 font-semibold flex items-center space-x-1"
              >
                <span>Összes eladó autó</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {forSaleCars.map((car) => (
                <div key={car.id} className="mini-card overflow-hidden">
                  {car.images && car.images[0] && (
                    <div className="h-48 bg-gray-200 relative">
                      <Image
                        src={
                          directusAPI.getFileUrl(car.images[0]) ||
                          "/images/hero.png"
                        }
                        alt={car.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {car.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {car.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-mini-green">
                        {car.price.toLocaleString()} {car.currency}
                      </span>
                      <span className="text-sm text-gray-500">
                        {car.year} • {car.mileage.toLocaleString()} km
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-mini-green text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Csatlakozz a Mini Cooper közösséghez!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Oszd meg szeretetedet a Mini Cooper iránt, és találkozz más
            rajongókkal
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="bg-white text-mini-green px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              Regisztráció
            </Link>
            <Link
              href="/login"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-mini-green transition-colors duration-200"
            >
              Bejelentkezés
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
