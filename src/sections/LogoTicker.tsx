import LogoPortal from '@/assets/logo-mi-portal-2024.png';
import LogoTodosUnidos from '@/assets/formosa.png';

export const LogoTicker = () => {
  return (
    <div className='py-8 md:py-12 bg-white' >
      <div className='container'>
        <div className='flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black,transparent)]'>
          <div className='flex gap-20 flex-none '>
            <img src={LogoPortal.src} alt="Logo Portal" className='logo-ticket-image'/>
            <img src={LogoTodosUnidos.src} alt="Logo Todos Unidos" className='logo-ticket-image'/>
            <img src={LogoPortal.src} alt="Logo Portal" className='logo-ticket-image'/>
            <img src={LogoTodosUnidos.src} alt="Logo Todos Unidos" className='logo-ticket-image'/>
            <img src={LogoPortal.src} alt="Logo Portal" className='logo-ticket-image'/>
          </div>
        </div>
      </div>
    </div>
  );
};
