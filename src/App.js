import React, { useState } from "react";
import {
  Phone,
  Calendar,
  Users,
  MapPin,
  Mail,
  Camera,
  Play,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import "./App.css";

const boats = [
  {
    id: 1,
    name: "Centurion Fi23",
    type: "Wake Boat",
    capacity: 14,
    price: 350,
    image: "/centaur/Centaur-6.JPG",
    features: [
      "Wake Tower",
      "Premium Sound System",
      "Luxury Interior",
      "Wake Boarding Equipment",
    ],
    deposit: "$2,500",
    gallery: [
      {
        type: "image",
        url: "/centaur/Centaur-1.JPG",
        caption: "Centurion Fi23 - Bow & Tower View",
      },
      {
        type: "image",
        url: "/centaur/Centaur-2.JPG",
        caption: "Centurion Fi23 - Port Side Profile",
      },
      {
        type: "image",
        url: "/centaur/Centaur-3.JPG",
        caption: "Centurion Fi23 - Starboard Bow",
      },
      {
        type: "image",
        url: "/centaur/Centaur-4.JPG",
        caption: "Centurion Fi23 - Aerial Perspective",
      },
      {
        type: "image",
        url: "/centaur/Centaur-5.JPG",
        caption: "Centurion Fi23 - Cockpit & Seating",
      },
      {
        type: "image",
        url: "/centaur/Centaur-6.JPG",
        caption: "Centurion Fi23 - Stern & Swim Platform",
      },
      {
        type: "image",
        url: "/centaur/centaur-7.JPG",
        caption: "Centurion Fi23 - Full Boat Profile",
      },
      {
        type: "video",
        url: "/centaur/centaur-7.mov",
        caption: "Centurion Fi23 - Video Tour",
      },
      {
        type: "video",
        url: "/centaur/centaur-fun.MOV",
        caption: "Centurion Fi23 - Fun on the Water",
      },
      {
        type: "video",
        url: "/centaur/centaur-wake.MOV",
        caption: "Centurion Fi23 - Wake Action",
      },
    ],
  },
  {
    id: 2,
    name: "Seadoos",
    type: "Jet Ski",
    capacity: 2,
    price: 125,
    image: "/seadoo/seadoo.JPG",
    features: [
      "High Performance Engine",
      "Built-in Cooler",
      "GPS Navigation",
      "Safety Equipment",
      "Water Sports Ready",
    ],
    deposit: "$500",
    gallery: [
      {
        type: "image",
        url: "/seadoo/seadoo.JPG",
        caption: "Seadoo Jet Ski",
      },
      {
        type: "image",
        url: "/seadoo/seadoo-action.JPG",
        caption: "Seadoo Jet Ski - Action Shot",
      },
      {
        type: "image",
        url: "/seadoo/seadoo-action2.JPG",
        caption: "Seadoo Jet Ski - Action Shot 2",
      },
      {
        type: "video",
        url: "/seadoo/seadoo-fun.MOV",
        caption: "Seadoo Jet Ski - Fun on the Water",
      },
      {
        type: "video",
        url: "/seadoo/seadoo-fun2.MOV",
        caption: "Seadoo Jet Ski - More Fun Action",
      },
    ],
  },
  {
    id: 3,
    name: "Seadoo Pontoon Boat",
    type: "Pontoon Boat",
    capacity: 10,
    price: 150,
    image: "/pontoon/pontoon-drone-back.JPEG",
    features: [
      "Spacious Deck",
      "Comfortable Seating",
      "Safety Equipment",
      "Perfect for Groups",
    ],
    deposit: "$750",
    gallery: [
      {
        type: "image",
        url: "/pontoon/pontoon-side.JPEG",
        caption: "Seadoo Pontoon Boat - Side View",
      },
      {
        type: "image",
        url: "/pontoon/pontoon-back.JPEG",
        caption: "Seadoo Pontoon Boat - Back View",
      },
      {
        type: "image",
        url: "/pontoon/pontoon-done-side2.JPEG",
        caption: "Seadoo Pontoon Boat - Side View 2",
      },
      {
        type: "image",
        url: "/pontoon/pontoon-drone-side.JPEG",
        caption: "Seadoo Pontoon Boat - Drone Side View",
      },
      {
        type: "image",
        url: "/pontoon/pontoon-drone-back.JPEG",
        caption: "Seadoo Pontoon Boat - Drone Back View",
      },
      {
        type: "image",
        url: "/pontoon/pontoon-deck.JPEG",
        caption: "Seadoo Pontoon Boat - Deck View",
      },
    ],
  },
];

const emptyBooking = {
  date: "",
  time: "",
  duration: "",
  guests: "",
  name: "",
  email: "",
  phone: "",
};

const App = () => {
  const [selectedBoat, setSelectedBoat] = useState(null);
  const [galleryBoat, setGalleryBoat] = useState(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [bookingForm, setBookingForm] = useState(emptyBooking);

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert(
      `Booking request submitted for ${selectedBoat.name}! We'll contact you shortly to confirm.`
    );
    setSelectedBoat(null);
    setBookingForm(emptyBooking);
  };

  const handleInputChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleCallNow = () => {
    window.location.href = "tel:+17808868251";
  };

  const calculateBoatPrice = (boat, duration) => {
    if (boat.name === "Centurion Fi23") {
      if (duration <= 3) {
        return duration * 350;
      }
      return duration * 250;
    }
    if (boat.name === "Seadoo Pontoon Boat") {
      if (duration === 8) {
        return 1250;
      }
      return duration * 150;
    }
    return boat.price * duration;
  };

  const getBoatPricingDisplay = (boat) => {
    if (boat.name === "Centurion Fi23") {
      return (
        <div className="fleet-item__price">
          <strong>$350/hr up to 3 hrs</strong>
          <small>$250/hr for 4+ hours · + gas</small>
        </div>
      );
    }
    if (boat.name === "Seadoo Pontoon Boat") {
      return (
        <div className="fleet-item__price">
          <strong>$150/hr</strong>
          <small>$1,250 full day (8 hrs) · + gas</small>
        </div>
      );
    }
    return (
      <div className="fleet-item__price">
        <strong>${boat.price}/hr</strong>
        <small>per hour + gas</small>
      </div>
    );
  };

  const handleEmailInquiry = () => {
    window.location.href = "mailto:Avery_John@icloud.com";
  };

  const openGallery = (boat, startIndex = 0) => {
    setGalleryBoat(boat);
    setCurrentMediaIndex(startIndex);
  };

  const closeGallery = () => {
    setGalleryBoat(null);
    setCurrentMediaIndex(0);
  };

  const nextMedia = () => {
    if (galleryBoat && currentMediaIndex < galleryBoat.gallery.length - 1) {
      setCurrentMediaIndex(currentMediaIndex + 1);
    }
  };

  const prevMedia = () => {
    if (currentMediaIndex > 0) {
      setCurrentMediaIndex(currentMediaIndex - 1);
    }
  };

  const scrollToFleet = () => {
    document.getElementById("fleet")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell">
      <header className="site-nav">
        <div className="site-nav__inner">
          <a className="site-nav__phone" href="tel:+17808868251">
            <Phone className="w-4 h-4" />
            (780) 886-8251
          </a>
          <button type="button" className="site-nav__cta" onClick={handleCallNow}>
            <Phone className="w-4 h-4" />
            Call Now
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero__media">
          <img
            src="/centaur/centaur-7.JPG"
            alt="Centurion Fi23 on Okanagan Lake"
          />
          <div className="hero__veil" aria-hidden="true" />
        </div>
        <div className="hero__content">
          <h1 className="hero__brand">Okanagan Adventure Rentals</h1>
          <p className="hero__headline">Premium boats on Okanagan Lake.</p>
          <p className="hero__support">
            Wake, cruise, or explore the water — book by the hour from Kelowna.
          </p>
          <div className="hero__actions">
            <button type="button" className="btn-solid" onClick={scrollToFleet}>
              View Fleet
            </button>
            <button type="button" className="btn-ghost" onClick={handleCallNow}>
              <Phone className="w-4 h-4" />
              Quick Call
            </button>
          </div>
        </div>
      </section>

      <section id="fleet" className="section section--mist">
        <div className="section__inner">
          <div className="section__head">
            <span className="section__eyebrow">The fleet</span>
            <h2 className="section__title">Choose your day on the water</h2>
            <p className="section__lede">
              Three boats, ready for wake sessions, jet ski thrills, or a slow
              pontoon cruise with friends.
            </p>
          </div>

          <div className="fleet">
            {boats.map((boat, index) => (
              <article
                key={boat.id}
                className={`fleet-item${index % 2 === 1 ? " fleet-item--flip" : ""}`}
              >
                <button
                  type="button"
                  className="fleet-item__media"
                  onClick={() => openGallery(boat)}
                  aria-label={`Open gallery for ${boat.name}`}
                >
                  <img src={boat.image} alt={boat.name} />
                  <span className="fleet-item__media-hint">
                    <Camera className="w-3.5 h-3.5" />
                    Gallery
                  </span>
                </button>

                <div className="fleet-item__body">
                  <p className="fleet-item__type">{boat.type}</p>
                  <h3 className="fleet-item__name">{boat.name}</h3>

                  <div className="fleet-item__meta">
                    <span>
                      <Users className="w-4 h-4" />
                      Up to {boat.capacity} guests
                    </span>
                  </div>

                  {getBoatPricingDisplay(boat)}

                  <p className="fleet-item__deposit">
                    Damage deposit: <b>{boat.deposit}</b>
                  </p>

                  <ul className="fleet-item__features">
                    {boat.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="fleet-item__actions">
                    <button
                      type="button"
                      className="btn-book"
                      onClick={() => setSelectedBoat(boat)}
                    >
                      <Calendar className="w-4 h-4" />
                      Book Now
                    </button>
                    <button
                      type="button"
                      className="btn-line"
                      onClick={() => openGallery(boat)}
                    >
                      <Camera className="w-4 h-4" />
                      Gallery
                    </button>
                    <button
                      type="button"
                      className="btn-line"
                      onClick={handleCallNow}
                    >
                      <Phone className="w-4 h-4" />
                      Call
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--deep">
        <div className="section__inner">
          <div className="section__head">
            <span className="section__eyebrow">Before you book</span>
            <h2 className="section__title">Simple policies, clear days</h2>
            <p className="section__lede">
              Plan with confidence — flexible cancellation and weather-ready
              rentals.
            </p>
          </div>

          <div className="policy-grid">
            <div className="policy-block">
              <h3>Flexible cancellation</h3>
              <p>
                Cancel up to 48 hours before your scheduled rental time with our
                trip cancellation policy.
              </p>
            </div>
            <div className="policy-block">
              <h3>Rain or shine</h3>
              <p>
                All rentals run rain or shine — we provide rain gear and keep
                safety gear ready for every condition.
              </p>
            </div>
          </div>

          <div className="policy-notes">
            <span>
              <i aria-hidden="true" />
              Free cancellation up to 48 hours before
            </span>
            <span>
              <i aria-hidden="true" />
              Weather-ready rentals with safety equipment
            </span>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="section__inner contact-layout">
          <div>
            <div className="section__head" style={{ marginBottom: 0 }}>
              <span className="section__eyebrow">Contact</span>
              <h2 className="section__title">Ready when you are</h2>
              <p className="section__lede">
                Call, email, or send a quick note — we&apos;ll help you lock in
                the right boat.
              </p>
            </div>

            <div className="contact-list">
              <a href="tel:+17808868251">
                <span className="contact-list__label">Phone</span>
                <span className="contact-list__value">(780) 886-8251</span>
                <span className="contact-list__hint">Available 24/7</span>
              </a>
              <a href="mailto:Avery_John@icloud.com">
                <span className="contact-list__label">Email</span>
                <span className="contact-list__value">Avery_John@icloud.com</span>
                <span className="contact-list__hint">Quick email response</span>
              </a>
              <div className="contact-static">
                <span className="contact-list__label">Location</span>
                <span className="contact-list__value">
                  1354 Water St, Kelowna, BC
                </span>
                <span className="contact-list__hint">
                  <MapPin className="w-3.5 h-3.5 inline mr-1" />
                  Easy parking available
                </span>
              </div>
            </div>
          </div>

          <form
            className="inquiry-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleEmailInquiry();
            }}
          >
            <input type="text" name="name" placeholder="Your name" required />
            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
            />
            <input type="tel" name="phone" placeholder="Phone number" />
            <textarea
              name="message"
              placeholder="Tell us about your rental needs..."
              rows="4"
            />
            <button type="submit" className="btn-book">
              <Mail className="w-4 h-4" />
              Send Inquiry
            </button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <p className="site-footer__brand">Okanagan Adventure Rentals</p>
        <p>Premium aquatic rentals for unforgettable lake days</p>
        <p>© {new Date().getFullYear()} Okanagan Adventure Rentals. All rights reserved.</p>
      </footer>

      {galleryBoat && (
        <div className="gallery-backdrop" role="dialog" aria-modal="true">
          <div className="gallery-header">
            <div>
              <h3>{galleryBoat.name}</h3>
              <p>
                {currentMediaIndex + 1} of {galleryBoat.gallery.length}
              </p>
            </div>
            <button
              type="button"
              className="modal-close"
              onClick={closeGallery}
              aria-label="Close gallery"
            >
              <X className="w-7 h-7 text-white" />
            </button>
          </div>

          <div className="gallery-stage">
            {galleryBoat.gallery[currentMediaIndex].type === "image" ? (
              <img
                src={galleryBoat.gallery[currentMediaIndex].url}
                alt={galleryBoat.gallery[currentMediaIndex].caption}
              />
            ) : (
              <video
                src={galleryBoat.gallery[currentMediaIndex].url}
                controls
                autoPlay
                muted
                loop
              >
                Your browser does not support the video tag.
              </video>
            )}

            {currentMediaIndex > 0 && (
              <button
                type="button"
                className="gallery-nav gallery-nav--prev"
                onClick={prevMedia}
                aria-label="Previous media"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {currentMediaIndex < galleryBoat.gallery.length - 1 && (
              <button
                type="button"
                className="gallery-nav gallery-nav--next"
                onClick={nextMedia}
                aria-label="Next media"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          <p className="gallery-caption">
            {galleryBoat.gallery[currentMediaIndex].caption}
          </p>

          <div className="gallery-thumbs">
            {galleryBoat.gallery.map((media, index) => (
              <button
                key={`${media.url}-${index}`}
                type="button"
                className={index === currentMediaIndex ? "active" : ""}
                onClick={() => setCurrentMediaIndex(index)}
                aria-label={`Go to media ${index + 1}`}
              >
                {media.type === "image" ? (
                  <img src={media.url} alt={media.caption} />
                ) : (
                  <div className="thumb-video">
                    <Play className="w-5 h-5" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedBoat && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="booking-modal">
            <div className="booking-modal__head">
              <h3>Book {selectedBoat.name}</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedBoat(null)}
                aria-label="Close booking"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="booking-modal__preview">
              <img src={selectedBoat.image} alt={selectedBoat.name} />
              <div className="booking-modal__preview-meta">
                <div>
                  <div>{selectedBoat.type}</div>
                  <div className="flex items-center gap-1 mt-1">
                    <Users className="w-4 h-4" />
                    Up to {selectedBoat.capacity} guests
                  </div>
                </div>
                <strong>${selectedBoat.price}/hr</strong>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <div className="booking-form__row">
                <input
                  type="date"
                  name="date"
                  value={bookingForm.date}
                  onChange={handleInputChange}
                  required
                />
                <select
                  name="time"
                  value={bookingForm.time}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="06:00">6:00 AM</option>
                  <option value="06:30">6:30 AM</option>
                  <option value="07:00">7:00 AM</option>
                  <option value="07:30">7:30 AM</option>
                  <option value="08:00">8:00 AM</option>
                  <option value="08:30">8:30 AM</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="09:30">9:30 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="10:30">10:30 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="11:30">11:30 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="12:30">12:30 PM</option>
                  <option value="13:00">1:00 PM</option>
                  <option value="13:30">1:30 PM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="14:30">2:30 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="15:30">3:30 PM</option>
                  <option value="16:00">4:00 PM</option>
                  <option value="16:30">4:30 PM</option>
                  <option value="17:00">5:00 PM</option>
                  <option value="17:30">5:30 PM</option>
                  <option value="18:00">6:00 PM</option>
                  <option value="18:30">6:30 PM</option>
                  <option value="19:00">7:00 PM</option>
                  <option value="19:30">7:30 PM</option>
                  <option value="20:00">8:00 PM</option>
                </select>
              </div>

              <div className="booking-form__row">
                <select
                  name="duration"
                  value={bookingForm.duration}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Duration</option>
                  {selectedBoat.name === "Centurion Fi23" ? (
                    <>
                      <option value="3">3 hours (minimum)</option>
                      <option value="4">4 hours</option>
                      <option value="5">5 hours</option>
                      <option value="6">6 hours</option>
                      <option value="7">7 hours</option>
                      <option value="8">8 hours</option>
                    </>
                  ) : selectedBoat.name === "Seadoo Pontoon Boat" ? (
                    <>
                      <option value="2">2 hours</option>
                      <option value="3">3 hours</option>
                      <option value="4">4 hours</option>
                      <option value="5">5 hours</option>
                      <option value="6">6 hours</option>
                      <option value="7">7 hours</option>
                      <option value="8">8 hours (Full Day - $1250)</option>
                    </>
                  ) : (
                    <>
                      <option value="2">2 hours</option>
                      <option value="4">4 hours</option>
                      <option value="8">Full day</option>
                    </>
                  )}
                </select>
                <input
                  type="number"
                  name="guests"
                  placeholder="# of guests"
                  value={bookingForm.guests}
                  onChange={handleInputChange}
                  max={selectedBoat.capacity}
                  required
                />
              </div>

              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={bookingForm.name}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={bookingForm.email}
                onChange={handleInputChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={bookingForm.phone}
                onChange={handleInputChange}
                required
              />

              {bookingForm.duration && (
                <div className="booking-total">
                  <div className="booking-total__row">
                    <span>Total cost</span>
                    <span>
                      $
                      {calculateBoatPrice(
                        selectedBoat,
                        parseInt(bookingForm.duration, 10)
                      )}
                    </span>
                  </div>
                  <div className="booking-total__note">
                    {selectedBoat.name === "Centurion Fi23" ? (
                      <>
                        {bookingForm.duration} hours —{" "}
                        {parseInt(bookingForm.duration, 10) <= 3
                          ? "$350/hr"
                          : "$250/hr"}{" "}
                        + gas
                      </>
                    ) : selectedBoat.name === "Seadoo Pontoon Boat" ? (
                      <>
                        {bookingForm.duration} hours —{" "}
                        {parseInt(bookingForm.duration, 10) === 8
                          ? "Full day rate $1250"
                          : "$150/hr"}{" "}
                        + gas
                      </>
                    ) : (
                      `${bookingForm.duration} hours × $${selectedBoat.price}/hour + gas`
                    )}
                  </div>
                </div>
              )}

              <button type="submit" className="btn-book" style={{ width: "100%" }}>
                Submit booking request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
