import { useState } from 'react';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import CodeRounded from '@mui/icons-material/CodeRounded';
import DnsOutlined from '@mui/icons-material/DnsOutlined';
import StorageOutlined from '@mui/icons-material/StorageOutlined';
import { expertise } from '../content';
import Tags from './Tags';

const icons = [CodeRounded, AccountTreeOutlined, StorageOutlined, DnsOutlined];

export default function Expertise() {
    const [selected, setSelected] = useState(0);
    const skill = expertise[selected];
    const SkillIcon = icons[selected];

    return (
        <div className="expertise">
            <div className="expertise-options" role="group" aria-label="Skill categories">
                {expertise.map(({ title }, index) => {
                    const Icon = icons[index];
                    return (
                        <button key={title} type="button" aria-pressed={selected === index} aria-controls="skill-details" onClick={() => setSelected(index)}>
                            <Icon />
                            <span>{title}</span>
                        </button>
                    );
                })}
            </div>
            <div className="expertise-panel" id="skill-details" aria-live="polite">
                <div className="expertise-icon" aria-hidden="true"><SkillIcon /></div>
                <div className="expertise-body" key={skill.title}>
                    <h3>{skill.title}</h3>
                    <p>{skill.description}</p>
                    <Tags items={skill.tags} />
                </div>
            </div>
        </div>
    );
}
