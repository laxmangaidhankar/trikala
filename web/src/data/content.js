import crossingImage from '../../images/cross.png';
import homeImage from '../../images/home.png';
import liveTrafficImage from '../../images/livetraffic.png';
import loginImage from '../../images/login.png';
import registrationImage from '../../images/registration.png';
import splashImage from '../../images/splash.png';

export const scenarios = [
  {
    id: 'braking',
    number: '01',
    title: 'Sudden braking',
    description: 'A car brakes ahead. A nearby-vehicle warning appears before the queue catches up.',
    event: 'SUDDEN BRAKING',
    alert: 'Brake event ahead',
    detail: 'A vehicle has slowed rapidly on North Loop.',
    severity: 'Warning',
  },
  {
    id: 'blindspot',
    number: '02',
    title: 'Blind-spot risk',
    description: 'A motorcycle moves alongside a truck. The blind-spot risk is surfaced on the map.',
    event: 'BLIND-SPOT RISK',
    alert: 'Vehicle in blind spot',
    detail: 'Motorcycle approaching the truck on your left.',
    severity: 'Caution',
  },
  {
    id: 'crash',
    number: '03',
    title: 'Crash detected',
    description: 'A possible incident is flagged and the emergency-response flow is demonstrated.',
    event: 'INCIDENT DETECTED',
    alert: 'Possible incident',
    detail: 'Response workflow ready to notify designated contacts.',
    severity: 'Priority',
  },
  {
    id: 'hazard',
    number: '04',
    title: 'Road hazard',
    description: 'A road obstruction is reported and appears as a heads-up for approaching traffic.',
    event: 'ROAD HAZARD',
    alert: 'Hazard on route',
    detail: 'A reported obstruction is ahead on North Loop.',
    severity: 'Caution',
  },
];

export const problems = [
  {
    icon: 'bolt',
    label: '01 / REACTION TIME',
    title: 'A split-second surprise',
    text: 'Sudden braking and unexpected obstacles leave very little time to react.',
  },
  {
    icon: 'eye',
    label: '02 / LIMITED VISIBILITY',
    title: 'Danger out of view',
    text: 'Blind spots can hide a motorcycle, pedestrian, or stopped vehicle.',
  },
  {
    icon: 'warning',
    label: '03 / ROAD CONDITIONS',
    title: 'Small hazards. Serious risk.',
    text: 'Potholes, slippery surfaces, and poor visibility can change a route in an instant.',
  },
  {
    icon: 'heart',
    label: '04 / AFTER THE IMPACT',
    title: 'Help should not have to wait',
    text: 'Reporting an incident and coordinating assistance takes time when every second matters.',
  },
];

export const steps = [
  ['01', 'Notice', 'Gather useful context from the journey and the surrounding road.'],
  ['02', 'Assess', 'Recognise a possible risk and decide which warning is relevant.'],
  ['03', 'Warn', 'Make the risk clear so a driver has more time to react.'],
  ['04', 'Detect', 'Flag a possible incident and start the appropriate response flow.'],
  ['05', 'Respond', 'Share incident context and help connect people with assistance.'],
];

export const prototypes = [
  {
    id: 'splash',
    number: '01',
    title: 'Safety network',
    detail: 'The TRIKALA opening screen introduces vehicle, pedestrian, and emergency safety.',
    icon: 'sparkle',
    image: splashImage,
    alt: 'Original TRIKALA safety-network splash screen',
  },
  {
    id: 'home',
    number: '02',
    title: 'Home dashboard',
    detail: 'A friendly starting point for traffic awareness, hazard reports, and safer journeys.',
    icon: 'radar',
    image: homeImage,
    alt: 'Original TRIKALA home dashboard with quick actions and a live traffic preview',
  },
  {
    id: 'registration',
    number: '03',
    title: 'Create account',
    detail: 'A clear onboarding flow for drivers and pedestrians to set up a safety profile.',
    icon: 'check',
    image: registrationImage,
    alt: 'Original TRIKALA account registration screen',
  },
  {
    id: 'livetraffic',
    number: '04',
    title: 'Live traffic',
    detail: 'A road view for approaching vehicles, crossing checks, and hazard alerts.',
    icon: 'pin',
    image: liveTrafficImage,
    alt: 'Original TRIKALA live traffic and safety radar screen',
  },
  {
    id: 'login',
    number: '05',
    title: 'Welcome back',
    detail: 'A simple sign-in experience with mobile, email, and OTP entry points.',
    icon: 'shield',
    image: loginImage,
    alt: 'Original TRIKALA login screen with mobile, email, and OTP options',
  },
  {
    id: 'cross',
    number: '06',
    title: 'Crossing alert',
    detail: 'A pedestrian crossing flow designed to alert nearby riders and confirm a safe crossing.',
    icon: 'warning',
    image: crossingImage,
    alt: 'Original TRIKALA pedestrian crossing alert screen',
  },
];
