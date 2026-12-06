import './sponsors.css';
import { useState } from 'react';
import { sponsors } from '../../data/sponsors';
import { useTranslation } from 'react-i18next';
import Title from '../../components/title/title';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export { fsum01Sponsors as sponsors } from '../../data/sponsors';

const Sponsors = () => {
    const { t } = useTranslation();
    const [selectedCar, setSelectedCar] = useState('FSUM01');
    
    const translateTierName = (tier) => {
        switch(tier) {
            case "Diamond":
            case "Gold":
            case "Silver":
            case "Bronze":
                return tier;
            case "partners":
                return t("sponsors.partner");
            case "software":
                return t("sponsors.software");
            case "institutions":
                return t("sponsors.inst");
            default:
                return tier;
        }
    };

    const pageData = {
        title: "Our Sponsors",
        description: "Discover the sponsors and partners who support FSUMinho, the Formula Student team from the University of Minho.",
        keywords: "sponsors, partners, FSUMinho, Formula Student, University of Minho, support, engineering, motorsport"
    };

    return (
        <div className="sponsors-page">
            <Helmet>
                <title>{pageData.title}</title>
                <meta name="description" content={pageData.description} />
                <meta name="keywords" content={pageData.keywords} />
            </Helmet>
            
            <div className="sponsors-header">
                <Title size="h1" title={t('sponsors.title')} />
                <p className="sponsors-subtitle">{t('sponsors.description')} </p>
                <p id="sponsors-car-label">{t('sponsors.select-car')}</p>
                <div className="sponsors-car-selector" role="group" aria-labelledby="sponsors-car-label">
                    {Object.entries(sponsors).map(([car, { logo }]) => (
                        <button
                            key={car}
                            type="button"
                            title={car}
                            aria-pressed={selectedCar === car}
                            onClick={() => setSelectedCar(car)}
                        >
                            <img src={logo} alt={car} />
                        </button>
                    ))}
                </div>
            </div>
            <div className="sponsors-container">
                {Object.entries(sponsors[selectedCar].sponsors)
                    .map(([tier, sponsorsList]) => (
                        <div key={tier} className="sponsor-tier-container">
                            <h2 className="sponsor-tier-title">
                                <span>{translateTierName(tier)}</span>
                            </h2>
                            
                            <div className="sponsor-tier">
                                {sponsorsList.map(({ name, img, url, style }) => (
                                    <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                                        <img 
                                            src={img} 
                                            alt={name} 
                                            className="sponsor-logo"
                                            loading="lazy" 
                                            style={style || {}} 
                                        />
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}

                <div className="sponsorship-card"
                    style={{
                        backgroundImage: `linear-gradient(
                            90deg,
                            #151515 0%,
                            rgba(21, 21, 21, 0.92) 40%,
                            rgba(21, 21, 21, 0.25) 100%
                        ), url('team/team_sponsors.png')`,
                    }}
                >
                    <h2>{t('sponsors.invite-title')}</h2>
                    <p>{t('sponsors.invite-description')}</p>
                    <Link to="/invest" className="sponsorship-card-link">
                        {t('navbar.invest')}
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Sponsors;