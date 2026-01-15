import React from 'react';
import './ClientGallery.css';

const ClientGallery = () => {
  // Client photos data - Real travel moments
  const photos = [
    {
      id: 1,
      src: 'https://images.pexels.com/photos/4403903/pexels-photo-4403903.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Deer on green grass field'
    },
    {
      id: 2,
      src: 'https://images.pexels.com/photos/320008/pexels-photo-320008.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Woman lying on wet grass field'
    },
    {
      id: 3,
      src: 'https://images.pexels.com/photos/11266598/pexels-photo-11266598.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Surfers in water'
    },
    {
      id: 4,
      src: 'https://images.pexels.com/photos/4870489/pexels-photo-4870489.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Happy mother and child in classic car'
    },
    {
      id: 5,
      src: 'https://images.pexels.com/photos/2403479/pexels-photo-2403479.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Woman hanging from train'
    },
    {
      id: 6,
      src: 'https://images.pexels.com/photos/322473/pexels-photo-322473.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Group of elephants drinking water'
    },
    {
      id: 7,
      src: 'https://images.pexels.com/photos/35052475/pexels-photo-35052475.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Traditional Veddah tribesmen in Anuradhapura'
    },
    {
      id: 8,
      src: 'https://images.pexels.com/photos/34651837/pexels-photo-34651837.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Elephant enjoying grass in jungle'
    },
    {
      id: 9,
      src: 'https://images.pexels.com/photos/18161079/pexels-photo-18161079.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Man in costume dancing'
    },
    {
      id: 10,
      src: 'https://res.cloudinary.com/enchanting/q_70,f_auto,w_1024,h_683,c_fit/exodus-web/2020/04/UGC_Content-Creator_Sri-Lanka_Ryan-Holland_20246-e1733227520443.jpg',
      alt: 'Sri Lanka travel experience'
    },
    {
      id: 11,
      src: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/87/d9/8f/welcome-to-sri-lanka.jpg?w=1200&h=900&s=1',
      alt: 'Welcome to Sri Lanka'
    },
    {
      id: 12,
      src: 'https://www.intrepidtravel.com/adventures/wp-content/uploads/2019/09/Intrepid-Travel-sri-lanka_dambulla_sigiriya-lion-rock-fortress_group-leader.jpg',
      alt: 'Sigiriya Lion Rock fortress'
    },
    {
      id: 13,
      src: 'https://images.pexels.com/photos/5042817/pexels-photo-5042817.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Men fishing on bamboo pole'
    },
    {
      id: 14,
      src: 'https://images.pexels.com/photos/319928/pexels-photo-319928.jpeg?auto=compress&cs=tinysrgb&w=600',
      alt: 'Woman riding bicycle by the seashore'
    }
  ];

  return (
    <section className="client-gallery-section">
      {/* Section Header */}
      <div className="client-gallery-header">
        <h2 className="client-gallery-title">
          Captured moments with our clients
        </h2>
        <p className="client-gallery-description">
          Real experiences from travelers who chose us for their Sri Lankan adventure
        </p>
      </div>

      {/* Full-Width Photos Grid */}
      <div className="client-gallery-grid">
        {photos.map((photo) => (
          <div key={photo.id} className="client-gallery-item">
            <img
              src={photo.src}
              alt={photo.alt}
              className="client-gallery-image"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientGallery;