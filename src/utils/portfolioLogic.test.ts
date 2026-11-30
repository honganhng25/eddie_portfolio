import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_ASSETS,
  NAV_LINKS,
  SOCIAL_LINKS,
  MARQUEE_IMAGES,
  SERVICES_DATA,
  PROJECTS_DATA,
  ABOUT_TEXT,
  getDesktopNavDelay,
  getDesktopSocialDelay,
  getDrawerNavDelay,
  getDrawerSocialDelay,
  splitAndTripleMarqueeImages,
  calculateMarqueeOffset,
  calculateCardStackTransform,
  calculateCharRange,
  getProjectMedia,
  INQUIRY_EMAIL,
  INQUIRY_ENDPOINT,
  buildInquiryMailto,
  buildInquiryPayload,
} from './portfolioLogic';

test('hero assets and delay helpers match specification', () => {
  assert.equal(NAV_LINKS.length, 3);
  assert.equal(SOCIAL_LINKS.length, 4);
  assert.equal(
    HERO_ASSETS.bgVideo,
    './assets/aistudio/Blue_Dark_Blue_Gradient_Color_and_Style_Video_Background_55309357.mp4'
  );
  assert.equal(getDesktopNavDelay(0), '1000ms');
  assert.equal(getDesktopSocialDelay(1), '1230ms');
  assert.equal(getDrawerNavDelay(1, true), '380ms');
  assert.equal(getDrawerSocialDelay(2, true), '670ms');
});

test('MARQUEE_IMAGES holds only local files and splits into two repeated rows', () => {
  assert.equal(MARQUEE_IMAGES.length, 8);
  assert.ok(MARQUEE_IMAGES.every((src) => src.startsWith('./')));
  const { row1, row2, row1Count, row2Count } =
    splitAndTripleMarqueeImages(MARQUEE_IMAGES);
  assert.equal(row1Count, 4);
  assert.equal(row2Count, 4);
  assert.equal(row1.length, 16);
  assert.equal(row2.length, 16);
});

test('calculateMarqueeOffset and calculateCardStackTransform compute expected values', () => {
  const res = calculateMarqueeOffset(500, 300, 800);
  assert.equal(res.offset, 300);
  assert.equal(res.row1TranslateX, 100);
  assert.equal(res.row2TranslateX, -100);

  const card0 = calculateCardStackTransform(0, 3);
  const card2 = calculateCardStackTransform(2, 3);
  assert.equal(card0.targetScale, 0.94);
  assert.equal(card0.topOffsetPx, 0);
  assert.equal(card2.targetScale, 1);
  assert.equal(card2.topOffsetPx, 56);
});

test('calculateCharRange and content section datasets match specification', () => {
  assert.deepEqual(calculateCharRange(0, 10), [0, 0.1]);
  assert.equal(SERVICES_DATA.length, 4);
  assert.equal(PROJECTS_DATA.length, 4);
  assert.equal(PROJECTS_DATA[0].name, 'Ký Ức Hà Nội');
  assert.equal(PROJECTS_DATA[3].name, 'Production Camp');
  assert.equal(getProjectMedia(PROJECTS_DATA[1])[0].kind, 'video');
  assert.equal(getProjectMedia(PROJECTS_DATA[1]).length, 8);
  assert.equal(getProjectMedia(PROJECTS_DATA[3]).length, 15);
  assert.ok(PROJECTS_DATA.every((project) => project.url?.startsWith('https://')));
  assert.equal(getProjectMedia({ ...PROJECTS_DATA[3], previewVideo: undefined, fullVideo: undefined, poster: undefined, gallery: [] }).length, 0);
  assert.equal(getProjectMedia(PROJECTS_DATA[2]).length, 8);
  assert.equal(
    getProjectMedia(PROJECTS_DATA[2])[1].src,
    './assets/projects/sidewalk-library-landing.jpg'
  );
  assert.equal(getProjectMedia(PROJECTS_DATA[0]).length, 8);
  assert.equal(
    getProjectMedia(PROJECTS_DATA[0])[0].src,
    './assets/projects/ky-uc-ha-noi-walkthrough.mp4'
  );
  assert.ok(ABOUT_TEXT.includes('build unforgettable digital experiences together!'));
});

test('inquiries are addressed to Eddie and carry the form fields', () => {
  const fields = {
    name: ' Lan ',
    email: 'lan@example.com',
    service: 'UI/UX & Web Design',
    message: 'Hello & welcome',
  };
  assert.equal(INQUIRY_EMAIL, 'nguyenhonganhssu@gmail.com');
  assert.equal(INQUIRY_ENDPOINT, 'https://formsubmit.co/ajax/nguyenhonganhssu@gmail.com');
  const payload = buildInquiryPayload(fields);
  assert.equal(payload.name, 'Lan');
  assert.equal(payload.email, 'lan@example.com');
  assert.equal(payload.message, 'Hello & welcome');
  const mailto = buildInquiryMailto(fields);
  assert.ok(mailto.startsWith('mailto:nguyenhonganhssu@gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Hello & welcome')));
});
