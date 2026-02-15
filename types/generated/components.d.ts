import type { Schema, Struct } from '@strapi/strapi';

export interface HomepageCallToActionButton extends Struct.ComponentSchema {
  collectionName: 'components_homepage_call_to_action_buttons';
  info: {
    displayName: 'Call To Action Button';
    icon: 'arrowRight';
  };
  attributes: {
    link: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'homepage.call-to-action-button': HomepageCallToActionButton;
    }
  }
}
