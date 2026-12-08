import { Text, RichText, Field, withDatasourceCheck } from '@sitecore-jss/sitecore-jss-nextjs';
import { ComponentProps } from 'lib/component-props';

type FooterProps = ComponentProps & {
  fields: {
    copyright: Field<string>;
    description: Field<string>;
  };
};

const Footer = (props: FooterProps): JSX.Element => (
  <footer>
    <Text field={props.fields.copyright} />
    <RichText field={props.fields.description} />
  </footer>
);

export default withDatasourceCheck()(Footer);