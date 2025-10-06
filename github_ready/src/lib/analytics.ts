// Google Analytics utility functions
declare global {
  interface Window {
    gtag: (...args: any[]) => void;
  }
}

// Track page views
export const trackPageView = (url: string, title?: string) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('config', 'G-Z8S9Z3JDSC', {
      page_location: url,
      page_title: title,
    });
  }
};

// Track custom events
export const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window.gtag !== 'undefined') {
    window.gtag('event', eventName, {
      event_category: 'engagement',
      event_label: eventName,
      ...parameters,
    });
  }
};

// Educational-specific tracking events
export const trackProgramEnquiry = (programType: string) => {
  trackEvent('program_enquiry', {
    event_category: 'lead_generation',
    program_type: programType,
    value: 1,
  });
};

export const trackSchoolContact = (contactMethod: string) => {
  trackEvent('school_contact', {
    event_category: 'lead_generation',
    contact_method: contactMethod,
    value: 1,
  });
};

export const trackGalleryView = (galleryType: string) => {
  trackEvent('gallery_view', {
    event_category: 'content_engagement',
    gallery_type: galleryType,
  });
};

export const trackProgramView = (programName: string) => {
  trackEvent('program_view', {
    event_category: 'content_engagement',
    program_name: programName,
  });
};

export const trackTestimonialRead = () => {
  trackEvent('testimonial_read', {
    event_category: 'content_engagement',
  });
};

export const trackFAQOpen = (question: string) => {
  trackEvent('faq_opened', {
    event_category: 'content_engagement',
    question: question.substring(0, 50), // Truncate for privacy
  });
};