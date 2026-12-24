import {
  CalculatorIcon,
  CalendarIcon,
  CircleQuestionMarkIcon,
  ClockIcon,
  EyeIcon,
  GlobeIcon,
  GpuIcon,
  PaletteIcon,
} from "lucide-react";

import About from "./clients/about";
import Styleguide from "./clients/styleguide/Styleguide";
import Browser from "./clients/browser";
import Fountain from "./clients/fountain";
import Eyes from "./clients/eyes";
import Calculator from "./clients/calculator";
import Clock from "./clients/clock";
import Calendar from "./clients/calendar";

const clients = {
  about: {
    icon: CircleQuestionMarkIcon,
    title: "About Desktop",
    client: <About />,
    minimumSize: { width: 500, height: 255 },
  },
  styleguide: {
    icon: PaletteIcon,
    title: "Styleguide",
    client: <Styleguide />,
  },
  browser: {
    icon: GlobeIcon,
    title: "Browser",
    client: <Browser />,
    size: { width: 1500, height: 1100 },
  },
  fountain: {
    icon: GpuIcon,
    title: "Fountain",
    client: <Fountain />,
    size: { width: 300, height: 400 + 32 },
  },
  eyes: {
    icon: EyeIcon,
    title: "Eyes",
    client: <Eyes />,
    xsize: { width: 255, height: 165 },
  },
  calculator: {
    icon: CalculatorIcon,
    title: "Calculator",
    client: <Calculator />,
    size: { width: 255, height: 330 },
  },
  clock: {
    icon: ClockIcon,
    title: "Clock",
    client: <Clock />,
    size: { width: 300, height: 330 },
  },
  calendar: {
    icon: CalendarIcon,
    title: "Calendar",
    size: { width: 360, height: 330 },
    client: <Calendar />,
  },
};

export default clients;
