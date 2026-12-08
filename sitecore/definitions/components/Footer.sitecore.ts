import { CommonFieldTypes, SitecoreIcon, Manifest } from '@sitecore-jss/sitecore-jss-dev-tools';

export default function Footer(manifest: Manifest) {
  manifest.addComponent({
    name: 'Footer',
    icon: SitecoreIcon.DocumentFooter,
    fields: [
      { name: 'copyright', type: CommonFieldTypes.SingleLineText },
      { name: 'description', type: CommonFieldTypes.RichText },
    ],
  });
}