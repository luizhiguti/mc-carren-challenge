import TagsInput from '@/components/TagsInput'
import { CompanyProfile } from '@/types/profile'

// Chip component for styling keywords
function Chip({ label }: { label: string }) {
	return (
		<span className="inline-block bg-gray-200 text-gray-800 px-2 py-1 mr-2 mb-2 rounded-full text-sm">
			{label}
		</span>
	)
}

interface Props {
	profile: CompanyProfile
	onUpdate: (p: CompanyProfile) => void
}

export default function ProfileCard({ profile, onUpdate }: Props) {
	const updateField = (key: keyof CompanyProfile, value: any) =>
		onUpdate({ ...profile, [key]: value })

	return (
		<div className="bg-white p-6 rounded shadow mt-8 space-y-6">

			{/* Company Name */}
			<div>
				<label className="block font-semibold mb-1">Company Name</label>
				<div className="bg-gray-50 p-2 rounded">{profile.company_name}</div>
			</div>

			{/* Description */}
			<div>
				<label className="block font-semibold mb-1">Description</label>
				<div className="bg-gray-50 p-2 rounded whitespace-pre-wrap">
					{profile.company_description}
				</div>
			</div>

			{/* Keywords */}
			<div>
				<label className="block font-semibold mb-1">Tier 1 Keywords</label>
				<div className="bg-gray-50 p-2 rounded">
					<div>
						{profile.tier1_keywords.map((kw, i) => (
							<Chip key={`t1-${i}`} label={kw} />
						))}
					</div>
				</div>
			</div>
			<div>
				<label className="block font-semibold mb-1">Tier 2 Keywords</label>
				<div className="bg-gray-50 p-2 rounded">
					<div>
						{profile.tier2_keywords.map((kw, i) => (
							<Chip key={`t2-${i}`} label={kw} />
						))}
					</div>
				</div>
			</div>

			{/* Point of Contact */}
			<div>
				<label className="block font-semibold mb-1">Point of Contact (POC)</label>
				<input
					className="w-full p-2 border rounded"
					value={profile.poc}
					onChange={e => updateField('poc', e.target.value)}
				/>
			</div>

			{/* Emails */}
			<div>
				<label className="block font-semibold mb-1">Emails</label>
				<TagsInput
					value={profile.emails}
					onChange={tags => updateField('emails', tags)}
					placeholder='Add email' />
			</div>
		</div>
	)
}
