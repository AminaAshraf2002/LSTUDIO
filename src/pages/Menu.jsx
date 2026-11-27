import React, { useState, useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import './Menu.css';
import logoImg from '../assets/blacklogo.png';

const siteUrl = 'https://www.lstudiosalons.in';
const pageTitle = 'Service Catalogue 2026 | L Studio Premium Family Salon';
const pageDescription = 'Explore the 2026 service catalogue and pricing for L Studio Premium Family Salon in Thrissur.';
const pageImage = `${siteUrl}/assets/blacklogo-D.png`;

const menuCategories = [
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1600&q=85',
    groups: [
      {
        name: 'Gents',
        items: [
          { name: 'Highlights', price: '₹199 / Streak' },
          { name: 'Hair Wash', price: '₹200' },
          { name: 'Kids Hair Cut', price: '₹200' },
          { name: 'Beard Setting', price: '₹200' },
          { name: 'Beard Shaving', price: '₹200' },
          { name: 'Hair Cut', price: '₹297' },
          { name: 'Hair Setting', price: '₹297' },
          { name: 'Beard Colouring', price: '₹499' },
          { name: 'Hot Oil Massage', price: '₹600' },
          { name: 'Normal Hair Spa', price: '₹1,199*' },
          { name: 'Hair Colour', price: '₹1,499*' },
          { name: 'Anti-Dandruff Treatment', price: '₹1,499*' },
          { name: 'Anti-Dandruff Spa', price: '₹1,799*' },
          { name: 'Ammonia-Free Hair Colour', price: '₹1,999*' },
          { name: 'Keratin Treatment', price: '₹2,499*' },
          { name: 'Molecular Treatment', price: '₹2,500*' },
          { name: 'Olaplex Treatment', price: '₹2,999*' },
          { name: 'Cysteine Complex', price: '₹2,999*' },
          { name: 'Botox Treatment', price: '₹3,499*' },
          { name: 'Kera Smooth', price: '₹3,999*' },
          { name: 'Global Highlights', price: '₹4,999*' },
        ],
      },
      {
        name: 'Ladies',
        items: [
          { name: 'Hair Wash', price: '₹500' },
          { name: 'Hair Cut', price: '₹700' },
          { name: 'Hair Setting', price: '₹700' },
          { name: 'Advance Haircut', price: '₹999*' },
          { name: 'Iron Setting', price: '₹1,000*' },
          { name: 'Iron Curls', price: '₹1,500*' },
          { name: 'Tong Curls Setting', price: '₹1,500*' },
        ],
      },
    ],
  },
  {
    id: 'hair-treatments',
    name: 'Hair Treatments',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=85',
    groups: [
      {
        name: 'Scalp & Hair Treatments',
        items: [
          { name: "L'Oréal Anti-Dandruff Treatment", price: '₹1,500*' },
          { name: 'Lice Treatment', price: '₹2,499*' },
        ],
      },
      {
        name: 'Hair Texture Treatments',
        items: [
          { name: 'Smoothening', price: '₹5,999*' },
          { name: 'Permanent Blow-Dry', price: '₹6,999*' },
        ],
      },
      {
        name: 'Head Massage & Hair Spa',
        items: [
          { name: 'Hot Oil Massage', price: '₹999*' },
          { name: 'Head Massage', price: '₹999*' },
          { name: 'Deep Conditioning', price: '₹1,000*' },
          { name: "L'Oréal Hair Spa", price: '₹1,200*' },
          { name: 'Protein Hair Spa', price: '₹1,600*' },
        ],
      },
      {
        name: 'Hair Strengthening Treatments',
        items: [
          { name: "L'Oréal Metal DX Treatment", price: '₹1,999*' },
          { name: "L'Oréal Keratine Alpha Sleek", price: '₹2,500*' },
          { name: 'Molecular Treatment', price: '₹2,500*' },
          { name: 'Plex Treatment', price: '₹3,500*' },
        ],
      },
      {
        name: 'Hair Protein Treatments',
        items: [
          { name: 'Keratin Treatment', price: '₹8,999*' },
          { name: 'Botox Treatment', price: '₹9,999*' },
          { name: 'Cysteine Complex', price: '₹9,999*' },
          { name: 'Copa Cobana', price: '₹11,999' },
          { name: 'Brazilian Treatment', price: '₹11,999*' },
          { name: 'Kera Smooth', price: '₹11,999*' },
          { name: 'Nanoplastia', price: '₹11,999*' },
        ],
      },
    ],
  },
  {
    id: 'hair-coloring',
    name: 'Hair Coloring',
    imageUrl: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=85',
    groups: [
      {
        name: 'Hair Colour',
        items: [
          { name: 'Highlights', price: '₹399 / Streak' },
          { name: 'Root Touch-Up', price: '₹1,500*' },
          { name: 'Ammonia-Free Root Touch-Up', price: '₹1,999*' },
          { name: 'Global Hair Colour', price: '₹4,999*' },
          { name: 'Ombré', price: '₹6,999*' },
          { name: 'Balayage', price: '₹8,999*' },
          { name: 'Advanced Colour Techniques', price: '₹9,999*' },
        ],
      },
    ],
  },
  {
    id: 'facials',
    name: 'Facials',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786167889/lstudio-menu/s5du51rucwhvjf4tvuzy.jpg',
    groups: [
      {
        name: 'Regular Facials',
        items: [
          { name: 'Fruit Facial', price: '₹999' },
          { name: 'Raaga Fruit Facial', price: '₹1,499' },
          { name: 'Raaga Fairness Facial', price: '₹1,999' },
          { name: 'Kanpeki Pro Merge', price: '₹2,499' },
          { name: 'Kanpeki Pro Hydra', price: '₹2,499' },
          { name: 'Kanpeki Pro Matte', price: '₹2,799' },
        ],
      },
      {
        name: 'Advanced Facials',
        items: [
          { name: 'Raaga Anti Acne Facial', price: '₹2,999' },
          { name: 'Raaga Anti-Aging Facial', price: '₹3,499' },
          { name: 'Kanpeki Furutsu Facial', price: '₹3,499' },
          { name: 'Hydra Facial', price: '₹3,999*' },
          { name: 'Kanpeki Sensi Acne Facial', price: '₹3,999' },
          { name: 'Kanpeki Blanch', price: '₹3,999' },
          { name: 'Skin Miracle', price: '₹3,999' },
          { name: 'Kanpeki Kiseki', price: '₹4,999' },
          { name: 'O3 Plus', price: '₹5,999' },
        ],
      },
    ],
  },
  {
    id: 'skin-rejuvenating-treatments',
    name: 'Skin Rejuvenating Treatments',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786167597/lstudio-menu/hbnmeufjcryldubqgwt8.jpg',
    groups: [
      {
        name: 'Skin Rejuvenating Treatment',
        items: [
          { name: 'Veg Peel Mask', price: '₹400*' },
          { name: 'Bleach', price: '₹500*' },
          { name: 'Foot Bleach', price: '₹599' },
          { name: 'Derma Light Bleach', price: '₹599' },
          { name: 'Cleanup', price: '₹600*' },
          { name: 'De-Tan', price: '₹600*' },
          { name: 'Kanpeki De-Tan', price: '₹800*' },
          { name: 'Back De-Tan', price: '₹800' },
          { name: 'Full Back Bleach', price: '₹800' },
          { name: 'Raaga De-Tan – Full Arms', price: '₹1,200' },
          { name: 'Full Arms Bleach', price: '₹1,200' },
          { name: 'Kanpeki Cleanup', price: '₹1,500*' },
          { name: 'Full Body Bleach', price: '₹3,999' },
          { name: 'Body Polishing', price: '₹4,000*' },
        ],
      },
    ],
  },
  {
    id: 'threading',
    name: 'Threading',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786167505/lstudio-menu/z7egk0d1wrw94trxow52.jpg',
    groups: [
      {
        name: 'Threading',
        items: [
          { name: 'Eyebrow', price: '₹30' },
          { name: 'Upper Lip', price: '₹30' },
          { name: 'Full Face', price: '₹150' },
        ],
      },
    ],
  },
  {
    id: 'pedicure-manicure',
    name: 'Pedicure / Manicure',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786167729/lstudio-menu/qy9tbzgg3zug7jog2xwl.jpg',
    groups: [
      {
        name: 'Pedicure',
        items: [
          { name: 'Normal Pedicure', price: '₹700' },
          { name: 'Raaga Pedicure', price: '₹1,000' },
          { name: 'Kanpeki Pedi Pie Pedicure', price: '₹1,200' },
        ],
      },
      {
        name: 'Advanced Pedicure',
        items: [
          { name: 'Kanpeki Alga Fondue Pedi', price: '₹1,200' },
          { name: 'Bombini Pedicure', price: '₹1,300' },
          { name: 'Bombini Donut Pedicure', price: '₹1,500' },
          { name: 'Kanpeki Drupe Pedicure', price: '₹2,000' },
        ],
      },
      {
        name: 'Manicure',
        items: [
          { name: 'Normal Manicure', price: '₹500' },
          { name: 'Raaga Manicure', price: '₹800' },
          { name: 'Kanpeki Pedi Pie Manicure', price: '₹999' },
        ],
      },
      {
        name: 'Advanced Manicure',
        items: [
          { name: 'Bombini Manicure', price: '₹1,000' },
          { name: 'Bombini Donut Manicure', price: '₹1,300' },
          { name: 'Kanpeki Alga Fondue Manicure', price: '₹1,499' },
          { name: 'Kanpeki Drupe Manicure', price: '₹1,500' },
        ],
      },
    ],
  },
  {
    id: 'nail-art',
    name: 'Nail Art',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786167788/lstudio-menu/j9mqadjcq0gqesfw3soz.jpg',
    groups: [
      {
        name: 'Nail Art',
        items: [
          { name: 'Basic Nail Polish', price: '₹100' },
          { name: 'Nail Cutting & Filing', price: '₹100' },
          { name: 'Gel Nail Polish', price: '₹1,000' },
          { name: 'Nail Extension', price: '₹1,500' },
        ],
      },
    ],
  },
  {
    id: 'davines',
    name: 'Davines',
    imageUrl: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1600&q=85',
    groups: [
      {
        name: 'Davines',
        items: [
          { name: 'Shine Spa', price: '₹2,299*' },
          { name: 'Davines Organic Spa', price: '₹2,299*' },
          { name: 'Dandruff Treatment', price: '₹2,499*' },
          { name: 'Colour Protection Spa', price: '₹2,499*' },
          { name: 'Expresso Spa', price: '₹2,499*' },
          { name: 'Scalp Detox Spa', price: '₹2,999*' },
          { name: 'Butter Spa', price: '₹2,999*' },
          { name: 'Dandruff Spa', price: '₹2,999*' },
          { name: 'Frizz Control Spa', price: '₹2,999*' },
          { name: 'Repairing Spa', price: '₹3,499*' },
          { name: 'Hairfall Control Spa', price: '₹3,999*' },
        ],
      },
    ],
  },
  {
    id: 'waxing',
    name: 'Waxing',
    imageUrl: 'https://res.cloudinary.com/iyilekoa/image/upload/v1786163459/lstudio-menu/g7zurmizkte0bhubhbhx.jpg',
    groups: [
      {
        name: 'Waxing',
        items: [
          { name: 'Underarm Wax', price: '₹300' },
          { name: '¾ Hand Wax', price: '₹400' },
          { name: 'Half Leg Wax', price: '₹699' },
          { name: 'Full Leg Wax', price: '₹1,199' },
          { name: 'Full Arm Wax', price: '₹1,200' },
          { name: 'Full Body Wax', price: '₹4,999' },
        ],
      },
    ],
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'OfferCatalog',
  name: 'L Studio Premium Family Salon Service Catalogue 2026',
  description: pageDescription,
  url: `${siteUrl}/menu`,
  itemListElement: menuCategories.map((category) => ({
    '@type': 'OfferCatalog',
    name: category.name,
    itemListElement: category.groups.flatMap((group) =>
      group.items.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
        },
        price: service.price.match(/[\d,]+/)[0].replaceAll(',', ''),
        priceCurrency: 'INR',
        description: `${group.name}: ${service.price}`,
      }))
    ),
  })),
};

function Menu() {
  const [whiteLogoSrc, setWhiteLogoSrc] = useState(logoImg);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  useEffect(() => {
    // Generate white version of the logo for canvas rendering
    const img = new Image();
    img.src = logoImg;
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
          data[i] = 255 - data[i];     // r
          data[i + 1] = 255 - data[i + 1]; // g
          data[i + 2] = 255 - data[i + 2]; // b
        }
        ctx.putImageData(imageData, 0, 0);
        setWhiteLogoSrc(canvas.toDataURL());
      } catch {
        // Fallback if cross-origin taint blocks getImageData
        setWhiteLogoSrc(logoImg);
      }
    };
  }, []);

  const handlePrint = async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    
    try {
      const wrapper = document.querySelector('.lumora-menu-wrapper');
      wrapper.classList.add('generating-pdf');
      
      // Wait for CSS to apply
      await new Promise(resolve => setTimeout(resolve, 100));
      
      // Get all individual pages
      const pages = document.querySelectorAll('.lumora-page, .lumora-cover');
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      // Render each page to canvas ONE BY ONE to save iOS memory!
      for (let i = 0; i < pages.length; i++) {
        const canvas = await html2canvas(pages[i], {
          scale: 1.5, // 1.5 is crisp enough but prevents iOS memory crash
          useCORS: true,
          windowWidth: 1024,
          scrollY: 0
        });
        
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        if (i > 0) pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
      }
      
      pdf.save('LStudio_Menu.pdf');
    } catch (err) {
      console.error('Error generating PDF:', err);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      const wrapper = document.querySelector('.lumora-menu-wrapper');
      if (wrapper) wrapper.classList.remove('generating-pdf');
      setIsGeneratingPdf(false);
    }
  };

  const chunkArray = (array, size) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size));
    }
    return chunks;
  };

  const groupedItems = menuCategories.map((category) => ({
    ...category,
    items: category.groups.flatMap((group, groupIndex) =>
      group.items.map((service, itemIndex) => ({
        ...service,
        id: `${category.id}-${groupIndex}-${itemIndex}`,
        groupTitle: group.name,
      }))
    ),
  }));

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={`${siteUrl}/menu`} />

        <meta property="og:locale" content="en_IN" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={`${siteUrl}/menu`} />
        <meta property="og:site_name" content="L Studio Family Salon" />
        <meta property="og:image" content={pageImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={pageImage} />

        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <div className="lumora-menu-wrapper">
      {/* Action bar — hidden on print */}
      <div className="lumora-action-bar hide-on-print">
        <RouterLink to="/services" className="lumora-back-btn">
          &larr; Back to Services
        </RouterLink>
        <button onClick={handlePrint} className="lumora-download-btn" disabled={isGeneratingPdf}>
          {isGeneratingPdf ? 'Generating PDF...' : 'Download / Print Menu'}
        </button>
      </div>

      {/* Cover Page */}
      <section className="lumora-cover">
        <img src={isGeneratingPdf ? whiteLogoSrc : logoImg} alt="L Studio Logo" className="lumora-cover-logo" />
        <p>Premium Family Salon</p>
        <p className="lumora-cover-subtitle">Service Catalogue 2026</p>
      </section>

      {/* Category Pages */}
      {groupedItems.map((category, index) => {
        // Chunk items so that we strictly show a maximum of 8 items per page
        const itemChunks = chunkArray(category.items, 8);
        
        return (
          <React.Fragment key={category.id}>
            {/* Page A: Category Cover Image */}
            <section
              className="lumora-page lumora-category-cover"
              style={
                category.imageUrl
                  ? { backgroundImage: `url(${category.imageUrl})` }
                  : { backgroundColor: 'var(--lumora-bg)' }
              }
            >
              <div className="lumora-category-cover-title">
                <h2>{category.name}</h2>
              </div>
            </section>

            {/* Page B: Category Pricing List (Paginated) */}
            {itemChunks.map((chunk, chunkIndex) => (
              <section 
                key={`${category.id}-chunk-${chunkIndex}`} 
                className={`lumora-page lumora-pricing-page ${(index + chunkIndex) % 2 === 0 ? 'lumora-theme-dark' : 'lumora-theme-light'}`}
              >
                <div className="lumora-pricing-container">
                  <h3 className="lumora-pricing-title">{chunk[0].groupTitle}</h3>
                  <div className="lumora-price-list">
                    {chunk.map((item, itemIndex) => (
                      <React.Fragment key={item.id}>
                        {itemIndex > 0 && chunk[itemIndex - 1].groupTitle !== item.groupTitle && (
                          <h4 className="lumora-group-heading">{item.groupTitle}</h4>
                        )}
                        <div className="lumora-price-item">
                          <div className="lumora-price-row-line">
                            <span className="lumora-item-name">{item.name}</span>
                            <span className="lumora-item-price">{item.price}</span>
                          </div>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </React.Fragment>
        );
      })}

      <section className="lumora-page lumora-pricing-page lumora-theme-light">
        <div className="lumora-pricing-container">
          <h3 className="lumora-pricing-title">Pricing Notes</h3>
          <div className="lumora-menu-notes">
            <p>A 5% GST is applicable on all services.</p>
            <p>*Marked prices may vary depending on hair length, density, and product usage where noted in the hair sections.</p>
            <p>Skin rejuvenating treatment prices marked * may vary depending on product usage and treatment requirements.</p>
          </div>
        </div>
      </section>

      {/* Back Cover */}
      <section className="lumora-cover lumora-back-cover">
        <div className="lumora-back-content">
          <img src={logoImg} alt="L Studio Logo" className="lumora-back-logo" />
          <p>PREMIUM FAMILY SALON</p>
          
          <div className="lumora-contact-info">
            <p>www.lstudiosalons.in</p>
            <br />
            <p>East Fort, Thrissur</p>
            <p>+91 940 033 3894</p>
            <br />
            <p>Shoba City Mall</p>
            <p>+91 999 538 3895</p>
          </div>
        </div>
        
        <div className="lumora-qr-container">
          <svg className="lumora-qr" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="100" height="100" fill="#EAE0D5" fillOpacity="0" />
            <path d="M10 10H40V40H10V10ZM20 20V30H30V20H20Z" fill="#221C17" />
            <path d="M60 10H90V40H60V10ZM70 20V30H80V20H70Z" fill="#221C17" />
            <path d="M10 60H40V90H10V60ZM20 70V80H30V70H20Z" fill="#221C17" />
            <rect x="50" y="10" width="5" height="40" fill="#221C17" />
            <rect x="50" y="55" width="5" height="35" fill="#221C17" />
            <rect x="10" y="50" width="45" height="5" fill="#221C17" />
            <rect x="60" y="50" width="30" height="5" fill="#221C17" />
            <rect x="70" y="60" width="20" height="10" fill="#221C17" />
            <rect x="60" y="75" width="10" height="15" fill="#221C17" />
            <rect x="80" y="75" width="10" height="15" fill="#221C17" />
            <rect x="40" y="60" width="15" height="10" fill="#221C17" />
          </svg>
        </div>
      </section>
    </div>
  </>
  );
}

export default Menu;