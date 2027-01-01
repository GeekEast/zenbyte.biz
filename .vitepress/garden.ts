// Editorial choices use stable article paths. Frontmatter takes precedence.
import type { Topic } from './sections'

const network = '/docs/notes/network/'
const distributed = '/docs/notes/distributed-computing/'
const python = '/docs/notes/python/'
const badminton = '/docs/badminton/'
const events = '/docs/events/'

export const featured = [
  network + 'how-http-workds',
  '/docs/mantra/2.2-xin-jing-hui-zhe',
  badminton + 'badminton-gif',
  events + 'aws-summit-2024',
  distributed + 'program-vs-process-vs-thread',
  '/docs/notes/courses/top-cs-courses',
]

export const topicOverrides: Record<string, Topic> = {
  [distributed + 'choose-database-for-microservices']: 'thoughts',
  [distributed + 'clean-architecture']: 'thoughts',
  [distributed + 'concurrency-vs-parallelism']: 'thoughts',
  [distributed + 'stateful-vs-stateless']: 'thoughts',
  [distributed + 'pub-sub-vs-message-queue-vs-request-response']: 'thoughts',
  [python + 'benchmark']: 'experiments',
  [python + 'practice/boost-loop']: 'experiments',
  [python + 'practice/hangman']: 'experiments',
  [python + 'practice/how-to-reverse-a-list']: 'experiments',
}

export const seeds = new Set(['/docs/bugs/2024/bug-1', distributed + 'clean-architecture'])

// Reading paths are separate from citations in the author's text.
export const paths = [
  [network + 'osi-7-laysers', network + 'how-tcp-ip-works', network + 'how-http-workds', network + 'cookie-vs-session'],
  [distributed + 'program-vs-process-vs-thread', distributed + 'concurrency-vs-parallelism', distributed + 'reactive-programming'],
  [distributed + 'virtualization', distributed + 'container', distributed + 'iaas-caas-paas-faas-saas'],
  [distributed + 'choose-database-for-microservices', distributed + 'query-in-microservices', distributed + 'service-call-chain-in-microservices'],
  [python + 'loop-iterator', python + 'practice/boost-loop', python + 'benchmark'],
  [python + 'list-tuple-and-dictionary', python + 'practice/how-to-reverse-a-list', python + 'practice/hangman'],
  [python + 'filenames-path', python + 'file-i-o', python + 'error-handling'],
  [badminton + 'training-notes-2024-04-30', badminton + 'training-notes-2024-05-17', badminton + 'badminton-gif', badminton + 'double-rotatting', badminton + 'hengshan-match-ana'],
  [events + 'aws-summit-2024', events + 'build-self-healing-code'],
  [events + 'aws-summit-2024', events + 'scalable-custom-authorization'],
  [events + 'guru-rinpoche-empowerment', '/docs/mantra/1.3-lian-shi-qi-ju'],
]
