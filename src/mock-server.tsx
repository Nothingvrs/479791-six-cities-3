/* eslint @typescript-eslint/camelcase: ["error", {properties: "never"}] */
// Мок-сервер вместо учебного backend htmlacademy-react-3.appspot.com (отвечает 503).
// axios-адаптер обслуживает запросы приложения из локальных данных.

interface AnyObject {
  [key: string]: any;
}

const DELAY = 120;

const CITIES: AnyObject = {
  Paris: {name: `Paris`, location: {latitude: 48.8566, longitude: 2.3522, zoom: 13}},
  Cologne: {name: `Cologne`, location: {latitude: 50.9375, longitude: 6.9603, zoom: 13}},
  Brussels: {name: `Brussels`, location: {latitude: 50.8503, longitude: 4.3517, zoom: 13}},
  Amsterdam: {name: `Amsterdam`, location: {latitude: 52.37454, longitude: 4.897976, zoom: 13}},
  Hamburg: {name: `Hamburg`, location: {latitude: 53.5511, longitude: 9.9937, zoom: 13}},
  Dusseldorf: {name: `Dusseldorf`, location: {latitude: 51.225402, longitude: 6.776314, zoom: 13}}
};

const HOSTS: AnyObject[] = [
  {id: 1, name: `Angelina`, avatar_url: `img/avatar-angelina.jpg`, is_pro: true},
  {id: 2, name: `Max`, avatar_url: `img/avatar-max.jpg`, is_pro: false},
  {id: 3, name: `Sophie`, avatar_url: `img/avatar-angelina.jpg`, is_pro: false},
  {id: 4, name: `Lucas`, avatar_url: `img/avatar-max.jpg`, is_pro: true}
];

const GOODS: string[] = [
  `Wi-Fi`, `Heating`, `Kitchen`, `Fridge`, `Washing machine`,
  `Coffee machine`, `Dishwasher`, `Towels`, `Baby seat`, `Cable TV`, `Breakfast`
];

const PHOTOS: string[] = [
  `img/apartment-01.jpg`,
  `img/apartment-02.jpg`,
  `img/apartment-03.jpg`,
  `img/room.jpg`
];

// [city, title, type, price, rating, isPremium, bedrooms, adults, dLat, dLng, host, description]
const RAW: any[][] = [
  [`Paris`, `Loft with a view of the Eiffel Tower`, `apartment`, 210, 5, true, 2, 3, 0.012, 0.008, 0, `Bright loft on the top floor with panoramic windows overlooking the city.`],
  [`Paris`, `Quiet room near Sacré-Cœur`, `private room`, 95, 4, false, 1, 2, 0.02, -0.014, 1, `Cozy room in a historic building, five minutes from the metro.`],
  [`Paris`, `Family apartment in Le Marais`, `apartment`, 165, 4, false, 3, 5, -0.011, 0.017, 2, `Spacious apartment with a full kitchen for a comfortable family stay.`],
  [`Cologne`, `Studio by the Rhine`, `apartment`, 120, 4, false, 1, 2, 0.008, -0.01, 3, `Modern studio with a balcony and river views.`],
  [`Cologne`, `Attic room in the Old Town`, `private room`, 78, 3, false, 1, 2, -0.006, 0.012, 0, `Attic room under the roof with wooden beams and a skylight.`],
  [`Cologne`, `Loft near the Cathedral`, `house`, 190, 5, true, 2, 4, 0.003, -0.005, 1, `Two-level loft a short walk from the Cologne Cathedral.`],
  [`Brussels`, `Apartment on Grand Place`, `apartment`, 150, 5, true, 2, 4, 0.005, 0.006, 2, `Stylish apartment in the very center of Brussels.`],
  [`Brussels`, `Garden house in Ixelles`, `house`, 175, 4, false, 3, 6, -0.018, 0.021, 3, `Separate house with a garden on a quiet street.`],
  [`Brussels`, `Room near the EU quarter`, `private room`, 70, 3, false, 1, 1, 0.016, -0.012, 1, `Practical room for business trips and short stays.`],
  [`Amsterdam`, `Canal view apartment`, `apartment`, 185, 5, true, 2, 4, 0.01, 0.014, 0, `Classic Amsterdam apartment overlooking one of the central canals.`],
  [`Amsterdam`, `Houseboat with terrace`, `house`, 220, 4, false, 2, 4, -0.014, -0.008, 2, `Houseboat with a private terrace on the water.`],
  [`Amsterdam`, `Room in Jordaan`, `private room`, 88, 4, false, 1, 2, 0.019, -0.017, 3, `Sunny room in the charming Jordaan district.`],
  [`Hamburg`, `Apartment in HafenCity`, `apartment`, 140, 4, false, 2, 4, 0.011, 0.019, 1, `New building apartment next to the harbor promenade.`],
  [`Hamburg`, `Loft in a warehouse district`, `house`, 200, 5, true, 3, 6, -0.009, -0.013, 2, `Spacious loft with high ceilings in a converted warehouse.`],
  [`Hamburg`, `Room near Alster Lake`, `private room`, 75, 3, false, 1, 2, 0.017, -0.006, 0, `Quiet room within walking distance of the lake.`],
  [`Dusseldorf`, `Studio on Königsallee`, `apartment`, 130, 4, false, 1, 2, 0.006, -0.009, 3, `Compact studio on the famous shopping street.`],
  [`Dusseldorf`, `Family house in Oberkassel`, `house`, 185, 4, false, 3, 6, -0.015, 0.011, 0, `Family house with a terrace across the river.`],
  [`Dusseldorf`, `Room in the Medienhafen`, `private room`, 68, 3, false, 1, 2, 0.014, 0.016, 2, `Room in a modern district full of cafes and galleries.`]
];

const makeOffer = (row: any[]): AnyObject => {
  const [cityName, title, type, price, rating, isPremium, bedrooms, adults, dLat, dLng, hostIdx, description] = row;
  const city = CITIES[cityName];
  return {
    id: 0,
    title,
    type,
    preview_image: PHOTOS[hostIdx % PHOTOS.length],
    images: PHOTOS,
    price,
    is_favorite: false,
    rating,
    is_premium: isPremium,
    bedrooms,
    max_adults: adults,
    goods: GOODS.slice(0, 4 + (hostIdx % 5)),
    description,
    host: HOSTS[hostIdx],
    city,
    location: {
      latitude: city.location.latitude + dLat,
      longitude: city.location.longitude + dLng,
      zoom: 16
    }
  };
};

const offers: AnyObject[] = RAW.map((row, idx) => {
  const offer = makeOffer(row);
  offer.id = idx + 1;
  return offer;
});

offers[0].is_favorite = true;
offers[3].is_favorite = true;

const demoUser: AnyObject = {
  id: 42,
  email: `demo@six-cities.local`,
  name: `Demo`,
  avatar_url: `img/avatar-max.jpg`,
  is_pro: false
};

const makeComment = (id: number, text: string, mark: number, date: string, user: AnyObject): AnyObject => ({
  id,
  comment: text,
  rating: mark,
  date,
  user
});

const commentsByOffer: AnyObject = {
  1: [
    makeComment(1, `Great location and a very cozy apartment. Would stay again!`, 5, `2020-01-26T13:51:50.417Z`, HOSTS[1]),
    makeComment(2, `The host was helpful, everything matched the description.`, 4, `2020-03-12T09:20:00.000Z`, HOSTS[2])
  ],
  2: [
    makeComment(3, `Quiet street, comfortable bed, fast Wi-Fi.`, 4, `2020-02-14T18:05:00.000Z`, HOSTS[3])
  ],
  4: [
    makeComment(4, `Amazing views of the Rhine. The studio is even better in person.`, 5, `2020-04-02T11:30:00.000Z`, HOSTS[0])
  ],
  7: [
    makeComment(5, `Apartment is right on Grand Place — perfect for exploring the city.`, 5, `2020-05-19T16:45:00.000Z`, HOSTS[1]),
    makeComment(6, `A bit noisy at night, but that is the center for you.`, 4, `2020-06-01T21:10:00.000Z`, HOSTS[2])
  ],
  10: [
    makeComment(7, `Woke up to canal views every morning. Wonderful stay.`, 5, `2020-07-08T07:55:00.000Z`, HOSTS[3])
  ]
};

let nextCommentId = 100;
let isLoggedIn = false;

const clone = (data: any) => JSON.parse(JSON.stringify(data));

const respond = (config: AnyObject, data: any) =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve({data: clone(data), status: 200, statusText: `OK`, headers: {}, config, request: {}});
    }, DELAY);
  });

const respondError = (config: AnyObject, status: number, message: string) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      reject({
        config,
        message,
        isAxiosError: true,
        response: {data: {}, status, statusText: message, headers: {}, config, request: {}}
      });
    }, DELAY);
  });

const parseBody = (config: AnyObject): AnyObject => {
  if (!config.data) {
    return {};
  }
  return typeof config.data === `string` ? JSON.parse(config.data) : config.data;
};

export const mockAdapter = (config: AnyObject): any => {
  const method = (config.method || `get`).toLowerCase();
  const url = (config.url || ``).replace(/^\/+/, ``);
  const parts = url.split(`/`);

  if (method === `get` && url === `hotels`) {
    return respond(config, offers);
  }

  if (method === `get` && parts[0] === `hotels` && parts[2] === `nearby`) {
    const id = Number(parts[1]);
    const current = offers.find((offer) => offer.id === id);
    const nearby = offers
      .filter((offer) => offer.id !== id && (!current || offer.city.name === current.city.name))
      .slice(0, 3);
    return respond(config, nearby);
  }

  if (parts[0] === `comments` && parts[1]) {
    const offerId = Number(parts[1]);
    const list = commentsByOffer[offerId] || [];
    if (method === `get`) {
      return respond(config, list);
    }
    if (method === `post`) {
      const body = parseBody(config);
      const comment = makeComment(
          ++nextCommentId,
          body.comment || ``,
          body.rating || 5,
          new Date().toISOString(),
          demoUser
      );
      commentsByOffer[offerId] = list.concat([comment]);
      return respond(config, commentsByOffer[offerId]);
    }
  }

  if (parts[0] === `favorite`) {
    if (method === `get`) {
      return respond(config, offers.filter((offer) => offer.is_favorite));
    }
    if (method === `post` && parts[1]) {
      const offerId = Number(parts[1]);
      const wantFavorite = parts[2] === `1`;
      const offer = offers.find((it) => it.id === offerId);
      if (!offer) {
        return respondError(config, 404, `Offer not found`);
      }
      offer.is_favorite = wantFavorite;
      return respond(config, offer);
    }
  }

  if (url === `login`) {
    if (method === `get`) {
      return isLoggedIn
        ? respond(config, demoUser)
        : respondError(config, 401, `Unauthorized`);
    }
    if (method === `post`) {
      const body = parseBody(config);
      isLoggedIn = true;
      return respond(config, Object.assign({}, demoUser, {email: body.email || demoUser.email}));
    }
  }

  return respondError(config, 404, `Unknown route: ${method} ${url}`);
};
