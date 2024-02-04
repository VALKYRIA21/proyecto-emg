interface Services {
  id: number;
  name: string;
  description: string;
  valueToCalculator: ValuesToCalculator;
}

interface ValuesToCalculator {
  valueOne: string;
}

export default Services;
