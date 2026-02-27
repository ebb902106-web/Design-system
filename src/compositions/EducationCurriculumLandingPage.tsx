import * as React from 'react';

import { cn } from '../utils/cn';
import tokens from '../../theme.js';
import { Button, ButtonGroup, Card, Footer, Header } from '../components';
import {
  IconCursor,
  IconDatabase,
  IconLayers,
  IconLightning,
  IconSparkles,
  IconUsers,
} from './education-curriculum-icons';

const figmaLogoUrl =
  'http://localhost:3845/assets/a2e947b1f6aae2cf14cdf48914649d9ae7b2db49.svg';
const xLogoUrl =
  'http://localhost:3845/assets/5c51b844fb854708851caed98d87ed82615ad4d2.svg';
const instagramLogoUrl =
  'http://localhost:3845/assets/7dfdefc8aa2596f807bed6752c771c6e1b929f97.svg';
const youtubeLogoUrl =
  'http://localhost:3845/assets/8d1b6c3d77a9c85e83e787c236c3299eea0364ef.svg';
const linkedInLogoUrl =
  'http://localhost:3845/assets/cc4b3a91a7c5ecb8233ac83db43644ecb17ceaec.svg';

export type EducationCurriculumLandingPageProps = {
  className?: string;
};

function PlaceholderImage({
  className,
  alt,
}: {
  className?: string;
  alt: string;
}) {
  return (
    <div
      className={cn(
        'overflow-hidden',
        'rounded-[var(--sds-size-radius-200)]',
        className,
      )}
      style={{
        backgroundColor: tokens.color.background.neutralTertiary,
        borderColor: tokens.color.border.default,
        borderWidth: 'var(--sds-size-stroke-border)',
        borderStyle: 'solid',
      }}
      role="img"
      aria-label={alt}
    />
  );
}

function BrandMark({ className }: { className?: string }) {
  return (
    <div className={cn('inline-flex items-center gap-[var(--sds-size-space-300)]', className)}>
      <img alt="Brand" src={figmaLogoUrl} className="h-6 w-6" />
    </div>
  );
}

function SocialIcons({ className }: { className?: string }) {
  const iconClass =
    'h-6 w-6 text-[color:var(--sds-color-icon-default-default)]';

  return (
    <div
      className={cn(
        'flex items-center gap-[var(--sds-size-space-400)]',
        className,
      )}
      aria-label="Social links"
    >
      <a href="#" aria-label="X" className="inline-flex">
        <img alt="" src={xLogoUrl} className={iconClass} />
      </a>
      <a href="#" aria-label="Instagram" className="inline-flex">
        <img alt="" src={instagramLogoUrl} className={iconClass} />
      </a>
      <a href="#" aria-label="YouTube" className="inline-flex">
        <img alt="" src={youtubeLogoUrl} className={iconClass} />
      </a>
      <a href="#" aria-label="LinkedIn" className="inline-flex">
        <img alt="" src={linkedInLogoUrl} className={iconClass} />
      </a>
    </div>
  );
}

export function EducationCurriculumLandingPage({
  className,
}: EducationCurriculumLandingPageProps) {
  return (
    <div
      className={cn(
        'min-h-screen bg-sds-bg-default text-sds-text-default',
        'flex flex-col items-center',
        className,
      )}
      data-node-id="2:2405"
      data-name="교육 커리큘럼 랜딩페이지"
    >
      <Header
        className="w-full"
        brand={<BrandMark />}
        links={[
          { label: '커리큘럼', href: '#curriculum' },
          { label: '강사진', href: '#instructors' },
          { label: '커뮤니티', href: '#community' },
          { label: '후기', href: '#reviews' },
          { label: '요금제', href: '#pricing' },
          { label: '문의', href: '#contact' },
        ]}
        actions={
          <ButtonGroup align="end">
            <Button label="커리큘럼 보기" variant="neutral" size="sm" />
            <Button label="무료체험 하기" variant="primary" size="sm" />
          </ButtonGroup>
        }
      />

      <main className="w-full flex flex-col items-center">
        <section
          className={cn(
            'w-[1200px]',
            'flex flex-col items-center justify-center',
            'py-[var(--sds-size-space-1600)]',
            'bg-sds-bg-default-secondary',
          )}
          data-node-id="2:2407"
          aria-label="Hero"
        >
          <h1 className="font-sds-title-hero text-sds-title-hero font-bold tracking-[-3px] leading-[1.2] text-sds-text-default text-center">
            미래를 설계하는 교육
          </h1>
          <p className="mt-[var(--sds-size-space-400)] font-sds-subtitle text-sds-subtitle text-sds-text-default-secondary text-center leading-[1.2]">
            실무 중심 커리큘럼으로 성장하세요
          </p>
          <ButtonGroup
            align="center"
            className="mt-[var(--sds-size-space-600)]"
          >
            <Button label="커리큘럼 보기" variant="neutral" />
            <Button label="수강신청" variant="primary" />
          </ButtonGroup>
        </section>

        <section
          className={cn(
            'w-[1200px]',
            'py-[var(--sds-size-space-1200)]',
            'bg-sds-bg-default-secondary',
          )}
          data-node-id="2:2408"
          aria-label="Images"
        >
          <div
            className={cn(
              'flex gap-[var(--sds-size-space-1200)]',
              'px-[var(--sds-size-space-1600)]',
            )}
          >
            <PlaceholderImage
              alt="Image placeholder 1"
              className="flex-1 aspect-[4/3]"
            />
            <PlaceholderImage
              alt="Image placeholder 2"
              className="flex-1 aspect-[4/3]"
            />
          </div>
        </section>

        <section
          id="curriculum"
          className={cn(
            'w-[1200px]',
            'bg-sds-bg-default',
            'p-[var(--sds-size-space-1600)]',
          )}
          data-node-id="2:2409"
          aria-label="커리큘럼 소개"
        >
          <div className="flex flex-col items-start gap-[var(--sds-size-space-400)]">
            <h2 className="font-sds-heading text-sds-heading text-sds-text-default leading-[1.2] tracking-[-2px]">
              커리큘럼 소개
            </h2>
            <p className="font-sds-subheading text-sds-subheading text-sds-text-default-secondary leading-[1.2]">
              당신의 목표에 맞는 과정을 선택하세요
            </p>
          </div>

          <div className="mt-[var(--sds-size-space-1200)] flex flex-wrap gap-[var(--sds-size-space-1200)]">
            <Card
              icon={<IconLightning className="h-6 w-6" />}
              title="프론트엔드 개발"
              description="React, TypeScript, Next.js 등 최신 프론트엔드 기술 스택을 실습 중심으로 학습합니다. 포트폴리오 프로젝트를 통해 실무 역량을 갖춥니다."
            />
            <Card
              icon={<IconCursor className="h-6 w-6" />}
              title="UX/UI 디자인"
              description="사용자 리서치부터 와이어프레임, 프로토타이핑까지 UX 디자인의 전 과정을 Figma와 함께 체계적으로 배웁니다."
            />
            <Card
              icon={<IconDatabase className="h-6 w-6" />}
              title="데이터 분석"
              description="Python과 SQL을 활용한 데이터 분석 기초부터 시각화, 머신러닝 입문까지. 데이터 기반 의사결정 능력을 키웁니다."
            />
            <Card
              icon={<IconLayers className="h-6 w-6" />}
              title="프로덕트 매니지먼트"
              description="제품 기획부터 출시, 성장까지 PM의 핵심 역량을 실제 케이스 스터디와 함께 학습합니다. 애자일 방법론도 포함됩니다."
            />
            <Card
              icon={<IconSparkles className="h-6 w-6" />}
              title="콘텐츠 마케팅"
              description="SEO, 소셜 미디어, 브랜딩 전략까지 디지털 마케팅의 핵심을 배웁니다. 실제 캠페인 기획 실습이 포함됩니다."
            />
            <Card
              icon={<IconUsers className="h-6 w-6" />}
              title="팀 프로젝트 실습"
              description="다양한 직군의 수강생들과 팀을 이루어 실제 서비스를 기획하고 개발합니다. 협업 경험과 네트워킹을 동시에 쌓으세요."
            />
          </div>
        </section>
      </main>

      <Footer
        className="w-full"
        brand={
          <div className="flex flex-col gap-[var(--sds-size-space-600)]">
            <BrandMark />
            <SocialIcons />
          </div>
        }
        sections={[
          {
            title: '커리큘럼',
            links: [
              { label: '프론트엔드 개발', href: '#curriculum' },
              { label: 'UX/UI 디자인', href: '#curriculum' },
              { label: '데이터 분석', href: '#curriculum' },
              { label: '프로덕트 매니지먼트', href: '#curriculum' },
              { label: '콘텐츠 마케팅', href: '#curriculum' },
              { label: '팀 프로젝트', href: '#curriculum' },
              { label: '어플리케이션 출시', href: '#curriculum' },
            ],
          },
          {
            title: '학습 지원',
            links: [
              { label: '멘토링 프로그램', href: '#support' },
              { label: '포트폴리오 리뷰', href: '#support' },
              { label: '취업 연계', href: '#support' },
              { label: '스터디 그룹', href: '#support' },
              { label: '온라인 Q&A', href: '#support' },
              { label: '학습 로드맵', href: '#support' },
              { label: '강사진 소개', href: '#instructors' },
            ],
          },
          {
            title: '리소스',
            links: [
              { label: '블로그', href: '#resources' },
              { label: '수강 후기', href: '#reviews' },
              { label: 'FAQ', href: '#faq' },
              { label: '이용약관', href: '#terms' },
              { label: '개인정보처리방침', href: '#privacy' },
              { label: '마케팅활용방침', href: '#marketing' },
              { label: '고객센터', href: '#contact' },
            ],
          },
        ]}
        bottomLinks={[]}
        copyright="© 2026"
      />
    </div>
  );
}

