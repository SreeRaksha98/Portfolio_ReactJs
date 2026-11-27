// Sections
const GitRecentProjects   = dynamic(import ('../../src/components/sections/projects/recent'));
const FeaturedProjects  = dynamic(import ( '../../src/components/sections/projects/featured'));
import dynamic from "next/dynamic";

import Color from '../../src/components/utils/page.colors'

import settings from '../../src/content/_settings.json'
import colors from '../../src/content/projects/_colors.json'
import TitleProjects from "./title.projects";

// this is the project page
export default function Projects({ user, repos }) {
	return (
		<>
			<TitleProjects/>
		<Color colors={colors} />
		<FeaturedProjects />
		<GitRecentProjects user={user} repos={repos} />
		</>
	)
}

export async function getServerSideProps({ res }) {
	res.setHeader(
		'Cache-Control',
		'public, s-maxage=600, stale-while-revalidate=59'
	)

	const fetchGitHubJson = async (url) => {
		try {
			const response = await fetch(url)
			if (!response.ok) {
				throw new Error(`GitHub request failed with ${response.status} ${response.statusText}`)
			}
			return await response.json()
		} catch (error) {
			console.error(`Unable to load GitHub data from ${url}:`, error)
			return null
		}
	}

	const [userData, reposData] = await Promise.all([
		fetchGitHubJson(`https://api.github.com/users/${settings.username.github}`),
		fetchGitHubJson(`https://api.github.com/users/${settings.username.github}/repos`),
	])

	let user = []
	if (userData && typeof userData.login === 'string') {
		user = [{
			login: userData.login,
			name: userData.name,
			avatar_url: userData.avatar_url,
			html_url: userData.html_url,
		}]
	} else if (userData) {
		console.error('Unexpected GitHub profile response:', userData)
	}

	let repos = []
	if (Array.isArray(reposData)) {
		repos = reposData.map(
			({ name, fork, description, forks_count, html_url, language, watchers, default_branch, homepage, pushed_at, topics }) => {
				const parsedTimestamp = Date.parse(pushed_at || '')
				const timestamp = Number.isFinite(parsedTimestamp) ? Math.floor(parsedTimestamp / 1000) : 0
				return {
					name, fork, description, forks_count, html_url, language, watchers,
					default_branch, homepage, timestamp,
					topics: Array.isArray(topics) ? topics : [],
					pushed_at,
				}
			}
		)

		repos.sort((a, b) => b.timestamp - a.timestamp)
		repos = repos.filter((repo, index) => index < 8 && !repo.topics.includes('github-config'))
	} else if (reposData) {
		console.error('Unexpected GitHub repositories response:', reposData)
	}

	return { props: { repos, user } }
}