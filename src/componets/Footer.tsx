import { resourcesLinks, platformLinks, communityLinks } from "../constants";

const Footer = () => {
  return (
    <footer className="mt-20 border-t py-10 border-[#d52a80]">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 px-6 max-w-7xl mx-auto">
        <div>
          <h3 className="text-md font-semibold text-neutral-500 mb-4">Recursos para Lectores</h3>
          <ul className="space-y-2">
            {resourcesLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-400 hover:text-neutral-600"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold text-neutral-500 mb-4">Nuestra Plataforma</h3>
          <ul className="space-y-2">
            {platformLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-400 hover:text-neutral-600"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-md font-semibold text-neutral-500 mb-4">Comunidad de Lectores</h3>
          <ul className="space-y-2">
            {communityLinks.map((link, index) => (
              <li key={index}>
                <a
                  className="text-neutral-400 hover:text-neutral-600"
                  href={link.href}
                >
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
