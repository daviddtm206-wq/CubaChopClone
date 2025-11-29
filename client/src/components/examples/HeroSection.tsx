import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onStartClick={() => console.log('Start clicked')} 
      onContactClick={() => console.log('Contact clicked')} 
    />
  );
}
