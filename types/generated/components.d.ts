import type { Schema, Struct } from '@strapi/strapi';

export interface KursusFeature extends Struct.ComponentSchema {
  collectionName: 'components_kursus_features';
  info: {
    displayName: 'Feature';
    icon: 'star';
  };
  attributes: {
    icon_name: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'kursus.feature': KursusFeature;
    }
  }
}
