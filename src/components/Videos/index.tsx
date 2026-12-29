import {useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl, {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import {coursePlaylist, videos, type Video} from '@site/src/data/vidyalms-videos';
import {cjForumPlaylist, cjForumVideos} from '@site/src/data/cjforum-videos';
import {quizPlaylist, quizVideos, type QuizVideo} from '@site/src/data/community-quiz-videos';
import {sociablePlaylist, sociableVideos} from '@site/src/data/sociable-videos';
import {surveyPlaylist, surveyVideos} from '@site/src/data/community-surveys-videos';
import {easyCommercePlaylist, easyCommerceVideos} from '@site/src/data/easycommerce-videos';

import styles from './styles.module.css';

const SITE = 'https://docs.shondalai.com';

const publicVideos = videos.filter((video) => video.youtube);
type Lesson = Video | QuizVideo;
const courses = {
  cjforum: {videos: cjForumVideos, playlist: cjForumPlaylist},
  'community-quiz': {videos: quizVideos, playlist: quizPlaylist},
  sociable: {videos: sociableVideos, playlist: sociablePlaylist},
  'community-surveys': {videos: surveyVideos, playlist: surveyPlaylist},
  easycommerce: {videos: easyCommerceVideos, playlist: easyCommercePlaylist},
};
const byId = new Map<string, Lesson>(
  [...publicVideos, ...Object.values(courses).flatMap(({videos}) => videos)].map((video) => [video.id, video]),
);

function findVideo(id: string): Lesson | undefined {
  return byId.get(id);
}

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function minutes(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 60))} min`;
}

function kicker(video: Lesson): string {
  if (video.id.startsWith('ECS')) return `Extra ${video.id.slice(3)}`;
  return video.episode ? `Episode ${video.episode}` : 'Quick answer';
}

function directory(id: string): string {
  if (id.startsWith('EC')) return 'easycommerce';
  if (id.startsWith('SC')) return 'sociable';
  if (id.startsWith('CS')) return 'community-surveys';
  if (id.startsWith('CF')) return 'cjforum';
  return id.startsWith('CQ') ? 'community-quiz' : 'vidyalms';
}

function picture(id: string): string {
  return `/img/${directory(id)}/videos/${id}.jpg`;
}

function pageOf(video: Lesson): string {
  return `/${directory(video.id)}/videos/${video.slug}`;
}

function playable(video: Lesson): boolean {
  return Boolean(video.published && (video.youtube || ('section' in video && video.mp4 && video.vtt)));
}

function watchUrl(video: Lesson, start = 0): string {
  if (video.youtube) {
    return `https://www.youtube.com/watch?v=${video.youtube}${start ? `&t=${start}s` : ''}`;
  }
  if ('section' in video && video.mp4) {
    return video.mp4 + (start ? `#t=${start}` : '');
  }
  return pageOf(video);
}

/** Keep the local poster until the visitor chooses to play the lesson. */
export function VideoPlayer({id}: {id: string}): ReactNode {
  const video = findVideo(id);
  const {search} = useLocation();
  const poster = useBaseUrl(picture(id));
  const stage = useRef<HTMLDivElement>(null);
  const localPlayer = useRef<HTMLVideoElement>(null);
  const [start, setStart] = useState(0);
  const [playRequest, setPlayRequest] = useState(0);
  const playing = playRequest > 0;

  useEffect(() => {
    const asked = Number.parseInt(new URLSearchParams(search).get('t') ?? '', 10);
    setPlayRequest(0);
    setStart(video && asked > 0 && asked < video.seconds ? asked : 0);
  }, [search, video]);

  if (!video || !playable(video)) {
    return null;
  }

  const play = (event: MouseEvent, from: number) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    setStart(from);
    // A second click on the same chapter must restart the YouTube frame too.
    setPlayRequest((request) => request + 1);
    if (localPlayer.current) {
      localPlayer.current.currentTime = from;
      // Controls remain available if the browser requires a second gesture.
      void localPlayer.current.play().catch(() => {});
    }
    stage.current?.scrollIntoView({block: 'nearest'});
  };

  const direct = !video.youtube && 'section' in video ? video : undefined;
  const embed = video.youtube ? `https://www.youtube-nocookie.com/embed/${video.youtube}` : undefined;
  const captions = 'section' in video ? '' : '&cc_load_policy=1';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.summary,
    thumbnailUrl: SITE + picture(id),
    uploadDate: video.published,
    duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
    ...(direct ? {contentUrl: direct.mp4} : {embedUrl: embed}),
  };

  return (
    <div className={styles.lesson}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Head>
      <div className={styles.stage} ref={stage}>
        {playing && direct ? (
          <video
            ref={localPlayer}
            key={direct.mp4}
            className={styles.frame}
            controls
            playsInline
            autoPlay
            aria-label={video.title}
            crossOrigin="anonymous"
            src={direct.mp4}
            onLoadedMetadata={(event) => { event.currentTarget.currentTime = start; }}>
            <track kind="captions" srcLang="en" label="English" src={direct.vtt} />
          </video>
        ) : playing ? (
          <iframe
            key={playRequest}
            className={styles.frame}
            src={`${embed}?autoplay=1&rel=0${captions}&start=${start}`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <a className={styles.poster} href={watchUrl(video, start)} onClick={(event) => play(event, start)}>
            <img src={poster} alt="" width={1280} height={720} />
            <span className={styles.play}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
              {start ? `Play from ${clock(start)}` : `Play video, ${minutes(video.seconds)}`}
            </span>
          </a>
        )}
      </div>
      <p className={styles.note}>
        {'section' in video ? 'Choose a chapter to play from that point.' : 'The video plays from YouTube, with captions.'}{' '}
        <Link href={watchUrl(video)}>{direct ? 'Open the video file' : 'Watch on YouTube'}</Link>
      </p>
      {video.chapters.length > 0 && (
        <ol className={styles.chapters} aria-label="Chapters">
          {video.chapters.map((chapter) => (
            <li key={chapter.start}>
              <a
                href={watchUrl(video, chapter.start)}
                aria-current={playing && start === chapter.start ? 'true' : undefined}
                onClick={(event) => play(event, chapter.start)}>
                <span className={styles.time}>{clock(chapter.start)}</span>
                <span>{chapter.title}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

function VideoRows({list}: {list: Lesson[]}): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();

  return (
    <ul className={styles.rows}>
      {list.map((video) => (
        <li key={video.id}>
          <Link className={styles.row} to={pageOf(video)}>
            <img src={withBaseUrl(picture(video.id))} alt="" width={1280} height={720} loading="lazy" />
            <span className={styles.rowText}>
              <span className={styles.meta}>{kicker(video)}, {playable(video) ? minutes(video.seconds) : 'Transcript'}</span>
              <strong>{video.name}</strong>
              <span>{video.summary}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The whole course on one page. */
export function VideoCourse({course}: {course?: keyof typeof courses}): ReactNode {
  const selected = course ? courses[course] : undefined;
  const parts: Array<[string, string, Lesson[]]> = selected
    ? [...new Set(selected.videos.map((v) => v.section))].map((section, i) => [
        section, `topic-${i + 1}`, selected.videos.filter((v) => v.section === section),
      ])
    : [
    ['Part 1: Run your academy with the Free edition', 'part-1', publicVideos.filter((v) => v.episode && v.part === 1)],
    ['Part 2: Do more with Pro', 'part-2', publicVideos.filter((v) => v.episode && v.part === 2)],
    ['Quick answers', 'quick-answers', publicVideos.filter((v) => !v.episode)],
  ];
  const first = (selected?.videos ?? publicVideos).find((video) => video.episode === 1);
  const playlist = selected ? selected.playlist : coursePlaylist;

  return (
    <>
      <p className={styles.actions}>
        {first && <Link className={styles.start} to={pageOf(first)}>Start with episode 1</Link>}
        {playlist && <Link href={playlist}>Open the playlist on YouTube</Link>}
      </p>
      {selected && (
        <nav className={styles.topics} aria-label="Course topics">
          {parts.map(([title, anchor]) => <a key={anchor} href={`#${anchor}`}>{title}</a>)}
        </nav>
      )}
      {parts.map(([title, anchor, list]) => list.length > 0 && (
        <section key={anchor} aria-labelledby={anchor}>
          <Heading as="h2" id={anchor}>{title}</Heading>
          <VideoRows list={list} />
        </section>
      ))}
    </>
  );
}

/** A pointer from a guide to the matching video, or to one chapter of it: <WatchVideo items="E04/1 E07/3" />. */
export function WatchVideo({items}: {items: string}): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();
  const picks = items.split(/\s+/).flatMap((item) => {
    const [id, number] = item.split('/');
    const video = findVideo(id);
    if (!video) {
      return [];
    }
    const index = number ? Number(number) - 1 : -1;
    const chapters = video.chapters.filter((chapter) => chapter.start > 0);
    const chapter = playable(video) ? chapters[index] : undefined;
    const end = chapters[index + 1]?.start ?? video.recap ?? video.seconds;
    return [{video, chapter, length: chapter ? end - chapter.start : video.seconds}];
  });

  if (!picks.length) {
    return null;
  }

  return (
    <aside className={styles.watch} aria-label="Videos about this guide">
      {picks.map(({video, chapter, length}) => (
        <Link key={video.id + (chapter?.start ?? 0)} className={styles.pick} to={`${pageOf(video)}${chapter ? `?t=${chapter.start}` : ''}`}>
          <img src={withBaseUrl(picture(video.id))} alt="" width={1280} height={720} loading="lazy" />
          <span className={styles.rowText}>
            <span className={styles.meta}>{playable(video) ? `Watch, ${minutes(length)}` : 'Read transcript'}</span>
            <strong>{chapter?.title ?? video.name}</strong>
            <span>{chapter ? `${kicker(video)}: ${video.name}` : kicker(video)}</span>
          </span>
        </Link>
      ))}
    </aside>
  );
}
