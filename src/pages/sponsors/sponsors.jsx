import './sponsors.css';
import { useEffect, useRef, useState } from 'react';
import { sponsors } from '../../data/sponsors';
import { useTranslation } from 'react-i18next';
import Title from '../../components/title/title';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';

export { fsum01Sponsors as sponsors } from '../../data/sponsors';

const cars = Object.keys(sponsors);

const Sponsors = () => {
    const { t } = useTranslation();
    const [selectedCar, setSelectedCar] = useState(cars[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        if (!dropdownOpen) return;

        const handlePointerDown = (event) => {
            if (!dropdownRef.current?.contains(event.target)) setDropdownOpen(false);
        };

        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, [dropdownOpen]);

    const closeDropdown = () => {
        setDropdownOpen(false);
        triggerRef.current?.focus();
    };
    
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
                {cars.length > 1 && (
                    <>
                        <p id="sponsors-car-label">{t('sponsors.select-car')}</p>
                        <div
                            className="sponsors-car-selector"
                            ref={dropdownRef}
                            onBlur={(event) => {
                                if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false);
                            }}
                            onKeyDown={(event) => {
                                if (dropdownOpen && event.key === 'Escape') closeDropdown();
                            }}
                        >
                            <button
                                id="sponsors-car-trigger"
                                type="button"
                                ref={triggerRef}
                                aria-labelledby="sponsors-car-label sponsors-car-trigger"
                                aria-expanded={dropdownOpen}
                                aria-controls="sponsors-car-options"
                                onClick={() => setDropdownOpen(open => !open)}
                            >
                                <img className="sponsors-car-logo" src={sponsors[selectedCar].logo} alt={selectedCar} />
                                <img className={dropdownOpen ? 'arrow rotate' : 'arrow'} src="/archive_assets/arrow.png" alt="" />
                            </button>
                            <ul id="sponsors-car-options" className={`dropdown-menu ${dropdownOpen ? 'open' : ''}`}>
                                {cars.filter(car => car !== selectedCar).map(car => (
                                    <li key={car}>
                                        <button
                                            type="button"
                                            tabIndex={dropdownOpen ? 0 : -1}
                                            onClick={() => {
                                                setSelectedCar(car);
                                                closeDropdown();
                                            }}
                                        >
                                            <img className="sponsors-car-logo" src={sponsors[car].logo} alt={car} />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </>
                )}
            </div>
            <div className="sponsors-container">
                {Object.entries(sponsors[selectedCar]?.sponsors ?? {})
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
