import {useEffect, useRef, useState, type MouseEvent, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl, {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import Heading from '@theme/Heading';
import {coursePlaylist, videos, type Video} from '@site/src/data/vidyalms-videos';

import styles from './styles.module.css';

const SITE = 'https://docs.shondalai.com';

const publicVideos = videos.filter((video) => video.youtube);

function findVideo(id: string): Video | undefined {
  return publicVideos.find((video) => video.id === id);
}

function clock(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}

function minutes(seconds: number): string {
  return `${Math.max(1, Math.round(seconds / 60))} min`;
}

function kicker(video: Video): string {
  return video.episode ? `Episode ${video.episode}` : 'Quick answer';
}

function pageOf(video: Video): string {
  return `/vidyalms/videos/${video.slug}`;
}

function watchUrl(video: Video, start = 0): string {
  return `https://www.youtube.com/watch?v=${video.youtube}${start ? `&t=${start}s` : ''}`;
}

/** The player of one video with its chapters. YouTube is contacted only after the visitor presses play. */
export function VideoPlayer({id}: {id: string}): ReactNode {
  const video = findVideo(id);
  const {search} = useLocation();
  const poster = useBaseUrl(`/img/vidyalms/videos/${id}.jpg`);
  const stage = useRef<HTMLDivElement>(null);
  const [start, setStart] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const asked = Number.parseInt(new URLSearchParams(search).get('t') ?? '', 10);
    setPlaying(false);
    setStart(video && asked > 0 && asked < video.seconds ? asked : 0);
  }, [search, video]);

  if (!video) {
    return null;
  }

  const play = (event: MouseEvent, from: number) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    event.preventDefault();
    setStart(from);
    setPlaying(true);
    stage.current?.scrollIntoView({block: 'nearest'});
  };

  const embed = `https://www.youtube-nocookie.com/embed/${video.youtube}`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.summary,
    thumbnailUrl: `${SITE}/img/vidyalms/videos/${id}.jpg`,
    uploadDate: video.published,
    duration: `PT${Math.floor(video.seconds / 60)}M${video.seconds % 60}S`,
    embedUrl: embed,
  };

  return (
    <div className={styles.lesson}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(data)}</script>
      </Head>
      <div className={styles.stage} ref={stage}>
        {playing ? (
          <iframe
            key={start}
            className={styles.frame}
            src={`${embed}?autoplay=1&rel=0&cc_load_policy=1&start=${start}`}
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
        The video plays from YouTube, with captions. <Link href={watchUrl(video)}>Watch on YouTube</Link>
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

function VideoRows({list}: {list: Video[]}): ReactNode {
  const {withBaseUrl} = useBaseUrlUtils();

  return (
    <ul className={styles.rows}>
      {list.map((video) => (
        <li key={video.id}>
          <Link className={styles.row} to={pageOf(video)}>
            <img src={withBaseUrl(`/img/vidyalms/videos/${video.id}.jpg`)} alt="" width={1280} height={720} loading="lazy" />
            <span className={styles.rowText}>
              <span className={styles.meta}>{`${kicker(video)}, ${minutes(video.seconds)}`}</span>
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
export function VideoCourse(): ReactNode {
  const parts: Array<[string, string, Video[]]> = [
    ['Part 1: Run your academy with the Free edition', 'part-1', publicVideos.filter((v) => v.episode && v.part === 1)],
    ['Part 2: Do more with Pro', 'part-2', publicVideos.filter((v) => v.episode && v.part === 2)],
    ['Quick answers', 'quick-answers', publicVideos.filter((v) => !v.episode)],
  ];
  const first = publicVideos.find((video) => video.episode === 1);

  return (
    <>
      <p className={styles.actions}>
        {first && <Link className={styles.start} to={pageOf(first)}>Start with episode 1</Link>}
        <Link href={coursePlaylist}>Open the playlist on YouTube</Link>
      </p>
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
    const chapter = chapters[index];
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
          <img src={withBaseUrl(`/img/vidyalms/videos/${video.id}.jpg`)} alt="" width={1280} height={720} loading="lazy" />
          <span className={styles.rowText}>
            <span className={styles.meta}>{`Watch, ${minutes(length)}`}</span>
            <strong>{chapter?.title ?? video.name}</strong>
            <span>{chapter ? `${kicker(video)}: ${video.name}` : kicker(video)}</span>
          </span>
        </Link>
      ))}
    </aside>
  );
}
