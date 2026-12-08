import { GraphQLSitemapService, StaticPath, constants } from '@sitecore-jss/sitecore-jss-nextjs';
import config from 'temp/config';
import { SitemapFetcherPlugin } from '..';
import { GetStaticPathsContext } from 'next';

class GraphqlSitemapServicePlugin implements SitemapFetcherPlugin {
  _graphqlSitemapService?: GraphQLSitemapService;

  get graphqlSitemapService(): GraphQLSitemapService {
    if (!this._graphqlSitemapService) {
      const clientFactory = require('lib/graphql-client-factory').default;
      this._graphqlSitemapService = new GraphQLSitemapService({
        siteName: config.sitecoreSiteName,
        clientFactory,
      });
    }
    return this._graphqlSitemapService;
  }

  async exec(context?: GetStaticPathsContext): Promise<StaticPath[]> {
    if (process.env.JSS_MODE === constants.JSS_MODE.DISCONNECTED) {
      return [];
    }
    return process.env.EXPORT_MODE
      ? this.graphqlSitemapService.fetchExportSitemap(config.defaultLanguage)
      : this.graphqlSitemapService.fetchSSGSitemap(context?.locales || []);
  }
}

export const graphqlSitemapServicePlugin = new GraphqlSitemapServicePlugin();
