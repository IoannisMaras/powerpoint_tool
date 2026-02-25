import { Injectable, Type } from '@angular/core';
import { StandardIntroLayoutComponent } from '../pages/presentation/components/layouts/standard/intro-layout.component';
import { IconBulletDescriptionLayoutComponent } from '../pages/presentation/components/layouts/standard/icon-bullet-description-layout.component';
import { VisualMetricsSlideLayoutComponent } from '../pages/presentation/components/layouts/standard/visual-metrics-slide-layout.component';
import { TableOfContentsLayoutComponent } from '../pages/presentation/components/layouts/standard/table-of-contents-layout.component';
import { NumberedBulletSingleImageLayoutComponent } from '../pages/presentation/components/layouts/standard/numbered-bullet-single-image-layout.component';
import { ModernIntroSlideLayoutComponent } from '../pages/presentation/components/layouts/modern/modern-intro-slide-layout.component';
import { GeneralIntroSlideLayoutComponent } from '../pages/presentation/components/layouts/general/general-intro-slide-layout.component';
import { TeamSlideLayoutComponent } from '../pages/presentation/components/layouts/general/team-slide-layout.component';
import { GeneralBasicInfoSlideLayoutComponent } from '../pages/presentation/components/layouts/general/basic-info-slide-layout.component';
import { GeneralBulletIconsOnlySlideLayoutComponent } from '../pages/presentation/components/layouts/general/bullet-icons-only-slide-layout.component';
import { GeneralBulletWithIconsSlideLayoutComponent } from '../pages/presentation/components/layouts/general/bullet-with-icons-slide-layout.component';
import { GeneralMetricsSlideLayoutComponent } from '../pages/presentation/components/layouts/general/metrics-slide-layout.component';
import { GeneralMetricsWithImageSlideLayoutComponent } from '../pages/presentation/components/layouts/general/metrics-with-image-slide-layout.component';
import { GeneralNumberedBulletsSlideLayoutComponent } from '../pages/presentation/components/layouts/general/numbered-bullets-slide-layout.component';
import { GeneralQuoteSlideLayoutComponent } from '../pages/presentation/components/layouts/general/quote-slide-layout.component';
import { GeneralTableInfoSlideLayoutComponent } from '../pages/presentation/components/layouts/general/table-info-slide-layout.component';
import { GeneralTableOfContentsSlideLayoutComponent } from '../pages/presentation/components/layouts/general/table-of-contents-slide-layout.component';
import { GeneralChartWithBulletsSlideLayoutComponent } from '../pages/presentation/components/layouts/general/chart-with-bullets-slide-layout.component';

@Injectable({
    providedIn: 'root'
})
export class LayoutService {
    private layoutMap: Record<string, Type<any>> = {
        'header-counter-two-column-image-text-slide': StandardIntroLayoutComponent,
        'header-bullets-title-description-image-slide': IconBulletDescriptionLayoutComponent,
        'visual-metrics': VisualMetricsSlideLayoutComponent,
        'table-of-contents-layout': TableOfContentsLayoutComponent,
        'header-bullets-image-split-slide': NumberedBulletSingleImageLayoutComponent,
        'intro-pitchdeck-slide': ModernIntroSlideLayoutComponent,
        'general:general-intro-slide': GeneralIntroSlideLayoutComponent,
        'general:team-slide': TeamSlideLayoutComponent,
        'general:basic-info-slide': GeneralBasicInfoSlideLayoutComponent,
        'general:bullet-icons-only-slide': GeneralBulletIconsOnlySlideLayoutComponent,
        'general:bullet-with-icons-slide': GeneralBulletWithIconsSlideLayoutComponent,
        'general:metrics-slide': GeneralMetricsSlideLayoutComponent,
        'general:metrics-with-image-slide': GeneralMetricsWithImageSlideLayoutComponent,
        'general:numbered-bullets-slide': GeneralNumberedBulletsSlideLayoutComponent,
        'general:quote-slide': GeneralQuoteSlideLayoutComponent,
        'general:table-info-slide': GeneralTableInfoSlideLayoutComponent,
        'general:table-of-contents-slide': GeneralTableOfContentsSlideLayoutComponent,
        'general:chart-with-bullets-slide': GeneralChartWithBulletsSlideLayoutComponent,
    };

    getComponent(layoutId: string): Type<any> | null {
        return this.layoutMap[layoutId] || null;
    }
}
