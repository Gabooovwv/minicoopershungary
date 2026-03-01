export type TimelineItem = {
  id: string;
  year: string;
  title: string;
  description: string;
  /** Ha true, a cím balra, a leírás jobbra; különben fordítva */
  titleOnLeft: boolean;
};

const defaultItems: TimelineItem[] = [
  {
    id: "1959",
    year: "1959",
    title: "Az első Mini Cooper megjelenése",
    description:
      "Alec Issigonis tervezte meg az eredeti Mini-t, amely forradalmi újításokat hozott az autóiparba.",
    titleOnLeft: true,
  },
  {
    id: "1961",
    year: "1961",
    title: "Mini Cooper S bemutatása",
    description:
      "John Cooper és a Cooper Car Company fejlesztette ki a sportosabb Mini Cooper verziókat.",
    titleOnLeft: false,
  },
  {
    id: "1964-1967",
    year: "1964-1967",
    title: "Monte Carlo Rally győzelmek",
    description:
      "A Mini Cooper S négy egymást követő évben nyerte meg a híres Monte Carlo Rally-t.",
    titleOnLeft: true,
  },
  {
    id: "2000",
    year: "2000",
    title: "Az eredeti Mini utolsó példánya",
    description:
      "Az eredeti Mini gyártása befejeződött, de a márka továbbra is él a BMW tulajdonában.",
    titleOnLeft: false,
  },
  {
    id: "2001",
    year: "2001",
    title: "Új Mini Cooper bemutatása",
    description:
      "A BMW bemutatta az új Mini Cooper-t, amely megtartotta az eredeti karaktert modern technológiával.",
    titleOnLeft: true,
  },
  {
    id: "2001-2024",
    year: "2001-2024",
    title: "Modern Mini Cooper korszak",
    description:
      "Az új Mini Cooper világszerte sikert arat, és további modellek jelennek meg.",
    titleOnLeft: false,
  },
];

type HistoryTimelineProps = {
  items?: TimelineItem[];
};

export function HistoryTimeline({
  items = defaultItems,
}: HistoryTimelineProps) {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Mini Cooper Idővonal
        </h2>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[42%] transform -translate-x-1/2 h-full w-0.5 bg-mini-green" />

          {/* Timeline items */}
          <div className="space-y-12">
            {items.map((item) => (
              <div key={item.id} className="relative flex items-center">
                <div className="absolute left-[42%] transform -translate-x-1/2 w-4 h-4 bg-mini-green rounded-full z-10" />
                {item.titleOnLeft ? (
                  <>
                    <div className="w-5/12 pr-12 text-right">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {item.year}
                      </h3>
                      <p className="text-gray-600">{item.title}</p>
                    </div>
                    <div className="w-5/12 pl-12">
                      <div className="bg-gray-100 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-5/12 pr-12 text-right">
                      <div className="bg-gray-100 p-4 rounded-lg">
                        <p className="text-sm text-gray-700">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    <div className="w-5/12 pl-12">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {item.year}
                      </h3>
                      <p className="text-gray-600">{item.title}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
