interface Services {
  id: number;
  name: string;
  description: string;
  image: string;
  detailedDescription?: string;
  valueToCalculator: ValuesToCalculator;
}

interface ValuesToCalculator {
  valueOne: string;
}

export default Services;
