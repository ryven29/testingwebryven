const toSeconds = (ts) => {
  const [minutes, seconds] = ts.split(":")
  return parseInt(minutes, 10) * 60 + parseFloat(seconds)
}

const parseLine = (start, end, taggedWords) => {
  const words = []
  const regex = /(\S+)\s*\((\d{2}:\d{2}\.\d+)\)/g
  let match

  while ((match = regex.exec(taggedWords)) !== null) {
    words.push({
      text: match[1],
      time: toSeconds(match[2]),
    })
  }

  return {
    start: toSeconds(start),
    end: toSeconds(end),
    words,
  }
}

export const UNETHICAL_LYRICS = [
  parseLine("00:26", "00:30", "Vertigo (00:26.8) in (00:27.4) your (00:27.7) arms (00:28.1)"),
  parseLine("00:30", "00:34", "One (00:30.3) second (00:30.7) you (00:31.2) hate (00:31.5) me, (00:31.9) then (00:32.3) it's (00:32.6) false (00:32.9) alarm (00:33.5)"),
  parseLine("00:34", "00:38", "That's (00:34.8) just (00:35.1) what (00:35.3) you (00:35.5) always (00:35.8) do, (00:36.5) every (00:37.1) time (00:37.7)"),
  parseLine("00:39", "00:43", "Watch (00:39.2) me (00:39.6) when (00:39.9) I (00:40.2) break (00:40.4) and (00:41.0) say (00:41.3) it's (00:41.6) paradise (00:41.9)"),
  parseLine("00:44", "00:47", "Set (00:44.4) my (00:44.8) body (00:45.2) aflame (00:46.1)"),
  parseLine("00:48", "00:52", "Lock (00:48.1) me (00:48.4) up (00:48.7) and (00:49.1) close (00:49.4) the (00:49.7) door (00:49.9) when (00:50.5) it (00:50.8) rains (00:51.1)"),
  parseLine("00:52", "00:56", "Maybe (00:52.5) it's (00:53.0) my (00:53.2) fault (00:53.5) I (00:54.1) put (00:54.3) you (00:54.6) up (00:54.9) so (00:55.3) high (00:55.7)"),
  parseLine("00:57", "01:01", "Darling, (00:57.1) I (00:57.7) think (00:57.9) you (00:58.2) could (00:58.5) make (00:58.8) the (00:59.2) devil (00:59.5) cry (01:00.2)"),
  parseLine("01:02", "01:05", "And (01:02.0) I've (01:02.3) been (01:02.6) waiting (01:02.9) for (01:03.6) the (01:03.9) sunset (01:04.2)"),
  parseLine("01:06", "01:10", "Waiting (01:06.2) on (01:06.8) a (01:07.1) sorry, (01:07.3) but (01:08.1) you're (01:08.4) never (01:08.7) sorry, (01:09.2) are (01:09.8) you? (01:10.1)"),
  parseLine("01:11", "01:15", "No, (01:11.0) you (01:11.5) don't (01:11.8) even (01:12.2) care, (01:12.7) how (01:13.3) can (01:13.6) you (01:13.9) stand (01:14.2) to (01:14.7) watch (01:15.0)"),
  parseLine("01:16", "01:18", "While (01:16.5) I'm (01:17.2)"),
  parseLine("01:19", "01:23", "Breaking (01:19.0) all (01:19.7) my (01:20.0) bones, (01:20.3) tryna (01:21.2) hold (01:21.7) you (01:22.1) close (01:22.4)"),
  parseLine("01:23", "01:27", "Cut (01:23.5) my (01:23.9) heart (01:24.2) right (01:24.7) out (01:25.2) my (01:25.7) body (01:26.0)"),
  parseLine("01:27", "01:32", "Tearing (01:27.8) off (01:28.5) my (01:28.9) skin (01:29.2) just (01:30.1) to (01:30.5) let (01:30.8) you (01:31.2) in (01:31.5)"),
  parseLine("01:32", "01:36", "Isn't (01:32.4) it (01:33.0) a (01:33.3) bit (01:33.6) unethical? (01:34.1)"),
  parseLine("01:36", "01:41", "Got (01:36.7) me (01:37.1) on (01:37.4) my (01:37.7) knees, (01:38.1) have (01:39.0) you (01:39.4) any (01:39.7) mercy (01:40.2)"),
  parseLine("01:41", "01:45", "Every (01:41.3) time (01:41.9) you (01:42.4) hurt (01:42.8) me, (01:43.4) baby? (01:43.9)"),
  parseLine("01:45", "01:49", "Tell (01:45.6) me, (01:46.1) have (01:46.5) I (01:46.8) not (01:47.1) given (01:47.5) you (01:48.1) enough? (01:48.5)"),
  parseLine("01:49", "01:54", "If (01:49.9) you (01:50.3) ever (01:50.6) loved (01:51.2) me, (01:51.8) let (01:52.3) me (01:52.8) go (01:53.3)"),
  parseLine("01:58", "02:02", "I (01:58.7) don't (01:59.0) know (01:59.4) what (01:59.9) it (02:00.3) is (02:00.6)"),
  parseLine("02:02", "02:07", "Got (02:02.7) me (02:03.1) wrapped (02:03.4) around (02:03.9) your (02:04.5) cold (02:04.9) fingertips (02:05.5)"),
  parseLine("02:07", "02:11", "Maybe (02:07.3) it's (02:07.8) my (02:08.1) fault (02:08.4) I (02:09.0) can't (02:09.3) walk (02:09.8) away (02:10.3)"),
  parseLine("02:11", "02:16", "Maybe (02:11.6) I (02:12.1) just (02:12.4) thought (02:12.8) you'd (02:13.3) feel (02:13.7) a (02:14.1) little (02:14.3) shame (02:14.9)"),
  parseLine("02:16", "02:20", "Oh, (02:16.4) I've (02:17.1) been (02:17.4) waiting (02:17.7) for (02:18.4) the (02:18.7) sunset (02:19.0)"),
  parseLine("02:21", "02:25", "Waiting (02:21.0) on (02:21.6) a (02:21.9) sorry, (02:22.2) but (02:23.0) you're (02:23.3) never (02:23.6) sorry, (02:24.1) are (02:24.7) you? (02:25.0)"),
  parseLine("02:25", "02:30", "No, (02:25.8) you (02:26.3) don't (02:26.6) even (02:27.0) care, (02:27.5) how (02:28.1) can (02:28.4) you (02:28.7) stand (02:29.0) to (02:29.5) watch (02:29.8)"),
  parseLine("02:31", "02:33", "While (02:31.3) I'm (02:32.0)"),
  parseLine("02:33", "02:38", "Breaking (02:33.8) all (02:34.5) my (02:34.8) bones, (02:35.1) tryna (02:36.0) hold (02:36.5) you (02:36.9) close (02:37.2)"),
  parseLine("02:38", "02:42", "Cut (02:38.3) my (02:38.7) heart (02:39.0) right (02:39.5) out (02:40.0) my (02:40.5) body (02:40.8)"),
  parseLine("02:42", "02:47", "Tearing (02:42.6) off (02:43.3) my (02:43.7) skin (02:44.0) just (02:44.9) to (02:45.3) let (02:45.6) you (02:46.0) in (02:46.3)"),
  parseLine("02:47", "02:51", "Isn't (02:47.2) it (02:47.8) a (02:48.1) bit (02:48.4) unethical? (02:48.9)"),
  parseLine("02:51", "02:55", "Got (02:51.5) me (02:51.9) on (02:52.2) my (02:52.5) knees, (02:52.9) have (02:53.8) you (02:54.2) any (02:54.5) mercy (02:55.0)"),
  parseLine("02:56", "03:00", "Every (02:56.1) time (02:56.7) you (02:57.2) hurt (02:57.6) me, (02:58.2) baby? (02:58.7)"),
  parseLine("03:00", "03:04", "Tell (03:00.4) me, (03:00.9) have (03:01.3) I (03:01.6) not (03:01.9) given (03:02.3) you (03:02.9) enough? (03:03.3)"),
  parseLine("03:04", "03:09", "If (03:04.7) you (03:05.1) ever (03:05.4) loved (03:06.0) me, (03:06.6) let (03:07.1) me (03:07.6) go (03:08.1)"),
  parseLine("03:09", "03:13", "Let (03:09.8) me (03:10.3) go (03:10.8)"),
  parseLine("03:14", "03:17", "I'll (03:14.2) let (03:14.7) you (03:15.1) go (03:15.6) if (03:16.3)"),
  parseLine("03:18", "03:21", "You (03:18.6) let (03:19.1) me (03:19.6) go (03:20.1)"),
  parseLine("03:22", "03:25", "Let (03:22.9) me (03:23.4) go (03:23.9)"),
  parseLine("03:25", "03:29", "And (03:25.1) I've (03:25.4) been (03:25.7) waiting (03:26.0) for (03:26.7) the (03:27.0) sunset (03:27.3)"),
  parseLine("03:29", "03:33", "Waiting (03:29.3) on (03:29.9) a (03:30.2) sorry, (03:30.5) but (03:31.3) you're (03:31.6) never (03:31.9) sorry, (03:32.4) are (03:33.0) you? (03:33.3)"),
  parseLine("03:34", "03:38", "No, (03:34.1) you (03:34.6) don't (03:34.9) even (03:35.3) care, (03:35.8) how (03:36.4) can (03:36.7) you (03:37.0) stand (03:37.3) to (03:37.8) watch (03:38.1)"),
  parseLine("03:39", "03:41", "While (03:39.6) I'm (03:40.3)"),
  parseLine("03:42", "03:46", "Breaking (03:42.1) all (03:42.8) my (03:43.1) bones, (03:43.4) tryna (03:44.3) hold (03:44.8) you (03:45.2) close (03:45.5)"),
  parseLine("03:46", "03:50", "Cut (03:46.6) my (03:47.0) heart (03:47.3) right (03:47.8) out (03:48.3) my (03:48.8) body (03:49.1)"),
  parseLine("03:50", "03:55", "Tearing (03:50.9) off (03:51.6) my (03:52.0) skin (03:52.3) just (03:53.2) to (03:53.6) let (03:53.9) you (03:54.3) in (03:54.6)"),
  parseLine("03:55", "03:59", "Isn't (03:55.5) it (03:56.1) a (03:56.4) bit (03:56.7) unethical? (03:57.2)"),
  parseLine("03:59", "04:04", "Got (03:59.8) me (04:00.2) on (04:00.5) my (04:00.8) knees, (04:01.2) have (04:02.1) you (04:02.5) any (04:02.8) mercy (04:03.3)"),
  parseLine("04:04", "04:08", "Every (04:04.4) time (04:05.0) you (04:05.5) hurt (04:05.9) me, (04:06.5) baby? (04:07.0)"),
  parseLine("04:08", "04:12", "Tell (04:08.7) me, (04:09.2) have (04:09.6) I (04:09.9) not (04:10.2) given (04:10.6) you (04:11.2) enough? (04:11.6)"),
  parseLine("04:13", "04:18", "If (04:13.0) you (04:13.4) ever (04:13.7) loved (04:14.3) me, (04:14.9) let (04:15.4) me (04:15.9) go (04:16.4)"),
  parseLine("04:36", "04:50", "I'd (04:36.2) watch (04:36.8) the (04:37.5) world (04:38.1) burn (04:39.2) down (04:40.2) just (04:41.5) to (04:42.0) see (04:42.5) you (04:43.2) in (04:43.8) the (04:44.2) lighting (04:44.7) of (04:46.2) the (04:46.6) embers (04:47.1)"),
]

export function getActiveLyricLine(currentTime) {
  return (
    UNETHICAL_LYRICS.find(
      (line) => currentTime >= line.start && currentTime < line.end
    ) || null
  )
}
