import { TractorCardProps } from './types';

interface TractorCategoryData {
  title: string;
  tractors: TractorCardProps[];
}

export const tractorCategories: TractorCategoryData[] = [
  {
    title: "Tractores Utilitarios – Menores a 100 hp",
    tractors: [
      {
        id: "util-special",
        imageUrl: "https://deere.com.ar/assets/images/region-3/products/tractors/specialty-tractors/5090e-cab-frutero-R3F001331-large-01.jpg",
        title: "Tractores Especiales",
        description: "Tractores para aplicaciones especiales tales como fruticultura, horticultura, vitivinicultura, etc.",
        buttonText: "Ver Tractores Especiales",
        horsepower: 90,
        engine: "John Deere PowerTech™ 4.5L",
        transmission: "PowrReverser™ 12F/12R",
      },
      {
        id: "util-5e",
        imageUrl: "https://deere.com.ar/assets/images/region-3/products/tractors/5e-series/5090e-tractor-R3F001338-large.jpg",
        title: "Tractores Serie 5E",
        description: "La serie 5E está compuesta por 6 modelos de tractores utilitarios versátiles y eficientes.",
        buttonText: "Ver Tractores Serie 5E",
        horsepower: 99,
        engine: "John Deere PowerTech™ 3029H",
        transmission: "SyncShuttle™ 9F/3R",
      },
    ],
  },
  {
    title: "Tractores Medianos – De 100 a 230 hp.",
    tractors: [
      {
        id: "medium-ganaderos",
        imageUrl: "https://deere.com.ar/assets/images/region-3/products/tractors/6j-series/tractor_6150j_gadanero_R3D002220-large.jpg",
        title: "Tractores Ganaderos",
        description: "En este rubro contamos con tractores de la serie 6E y 6J compatibles con cargadores frontales John Deere, ágiles con toda la tecnología necesaria para garantizar eficiencia de trabajo y productividad.",
        buttonText: "Ver Tractores Ganaderos",
        horsepower: 150,
        engine: "John Deere PowerTech™ 6.8L",
        transmission: "AutoQuad™ PLUS 20/20",
      },
      {
        id: "medium-agricola",
        imageUrl: "https://deere.com.ar/assets/images/region-3/products/tractors/6m-series/6170m-tractor-R3D002221-large.jpg",
        title: "Tractores Agrícolas Ganaderos",
        description: "Los tractores 6J, 6M, 7J, 7M y 7R son una fusión entre tecnología y productividad. Cuentan con eficientes sistemas hidráulicos de transmisión y electrónicos garantizando una agricultura altamente productiva.",
        buttonText: "Ver Tractores Agrícola Ganaderos",
        horsepower: 170,
        engine: "John Deere PowerTech™ PSS 6.8L",
        transmission: "CommandQuad™ PLUS",
      },
    ],
  },
  {
    title: "Tractores Grandes – Mayores a 230 hp.",
    tractors: [
       {
        id: "large-8r-9r",
        imageUrl: "https://deere.com.ar/assets/images/region-3/products/tractors/8r-series/8r-370-tractor-RRC_large.jpg",
        title: "Tractores Grandes",
        description: "Las series 8R y 9R fueron diseñadas para labores pesadas, donde la necesidad de tracción y las largas jornadas de trabajo exigen el máximo nivel del equipamiento.",
        buttonText: "Ver Tractores Grandes",
        horsepower: 370,
        engine: "John Deere PowerTech™ PSS 9.0L",
        transmission: "e23™ PowerShift",
      },
    ],
  },
];
