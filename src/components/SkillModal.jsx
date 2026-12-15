import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useSkills } from '../context/SkillContext';

export default function SkillModal({ isOpen, onClose, editingSkill = null, defaultType = 'Offering' }) {
  const { categories, experienceLevels, skillTypes, addSkill, editSkill } = useSkills();

  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]?.name || 'Programming');
  const [type, setType] = useState(defaultType);
  const [level, setLevel] = useState('Intermediate');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setError('');
    if (editingSkill) {
      setName(editingSkill.name || '');
      setCategory(editingSkill.category || categories[0]?.name || 'Programming');
      setType(editingSkill.type || 'Offering');
      setLevel(editingSkill.level || 'Intermediate');
      setDescription(editingSkill.description || '');
    } else {
      setName('');
      setCategory(categories[0]?.name || 'Programming');
      setType(defaultType);
      setLevel('Intermediate');
      setDescription('');
    }
  }, [isOpen, editingSkill, defaultType, categories]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = { name, category, type, level, description };
    const result = editingSkill ? editSkill(editingSkill.id, payload) : addSkill(payload);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onClose();
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      role="dialog"
      style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content border-0 rounded-4 shadow-lg">
          <div className="modal-header border-bottom-0 pb-0 px-4 pt-4">
            <h5 className="modal-title fw-bold">
              {editingSkill ? 'Edit Skill' : 'Add a New Skill'}
            </h5>
            <button
              type="button"
              className="btn btn-soft btn-sm p-2"
              onClick={onClose}
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body px-4 py-3">
              {error && (
                <div className="alert alert-danger py-2 small mb-3" role="alert">
                  {error}
                </div>
              )}

              <div className="mb-3">
                <label htmlFor="skill-name" className="form-label">
                  Skill Name *
                </label>
                <input
                  id="skill-name"
                  type="text"
                  className="form-control"
                  placeholder="e.g., React, UI/UX Design, Spanish"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <label htmlFor="skill-type" className="form-label">
                    Skill Type
                  </label>
                  <select
                    id="skill-type"
                    className="form-select"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    {skillTypes.map((item) => (
                      <option key={item} value={item}>
                        {item === 'Offering' ? 'Offering (I can teach)' : 'Learning (I want to learn)'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-sm-6">
                  <label htmlFor="skill-level" className="form-label">
                    Experience Level
                  </label>
                  <select
                    id="skill-level"
                    className="form-select"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    {experienceLevels.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {lvl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-3">
                <label htmlFor="skill-category" className="form-label">
                  Category
                </label>
                <select
                  id="skill-category"
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat.name} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-2">
                <label htmlFor="skill-description" className="form-label">
                  Short Note (optional)
                </label>
                <textarea
                  id="skill-description"
                  rows={3}
                  className="form-control"
                  placeholder="Share what topics you can cover or want to focus on..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer border-top-0 px-4 pb-4 pt-2">
              <button type="button" className="btn btn-soft" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingSkill ? 'Save Changes' : 'Add Skill'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
