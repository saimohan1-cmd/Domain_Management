import { useState } from 'react';

const PROGRAM_PATTERN = /^[A-Za-z0-9][A-Za-z0-9 .&()/-]*$/;

/** Client-side validation mirrors the server rules (DomainRequest.java) for instant feedback. */
function validate(values) {
  const errors = {};
  const program = values.program.trim();
  if (!program) errors.program = 'Program name is required';
  else if (program.length > 100) errors.program = 'Program name must be at most 100 characters';
  else if (!PROGRAM_PATTERN.test(program)) errors.program = 'Use only letters, digits, spaces and . & ( ) / -';

  const batch = Number(values.batch);
  if (values.batch === '') errors.batch = 'Batch is required';
  else if (!Number.isInteger(batch) || batch < 2000 || batch > 2100) errors.batch = 'Batch must be a year between 2000 and 2100';

  const cap = Number(values.capacity);
  if (values.capacity === '') errors.capacity = 'Capacity is required';
  else if (!Number.isInteger(cap)) errors.capacity = 'Capacity must be a whole number';
  else if (cap < 1) errors.capacity = 'Capacity must be at least 1';
  else if (cap > 5000) errors.capacity = 'Capacity must not exceed 5000';

  const q = values.qualification.trim();
  if (!q) errors.qualification = 'Qualification required is mandatory';
  else if (q.length > 255) errors.qualification = 'Qualification must be at most 255 characters';
  return errors;
}

export default function DomainForm({ initial, onSubmit, onCancel }) {
  const editing = Boolean(initial);
  const [values, setValues] = useState({
    program: initial?.program ?? '',
    batch: initial?.batch ?? 2025,
    capacity: initial?.capacity ?? '',
    qualification: initial?.qualification ?? '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setFormError('');
    const clientErrors = validate(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSaving(true);
    try {
      await onSubmit({
        program: values.program.trim(),
        batch: Number(values.batch),
        capacity: Number(values.capacity),
        qualification: values.qualification.trim(),
      });
    } catch (err) {
      setErrors(err.fieldErrors || {});          // server-side field errors (400)
      setFormError(err.message);                 // 409 duplicate, 422 capacity rule, 403, network ...
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit} noValidate>
        <h2>{editing ? 'Edit domain' : 'Add domain'}</h2>
        {editing && (
          <p className="muted">
            Currently enrolled: <strong>{initial.enrolled}</strong> (capacity cannot be set below this).
          </p>
        )}
        {formError && <div className="alert alert-error">{formError}</div>}

        <label>
          Program
          <input name="program" value={values.program} onChange={change} placeholder="e.g. MTech CSE" maxLength={120} />
          {errors.program && <span className="field-error">{errors.program}</span>}
        </label>

        <label>
          Batch (intake year)
          <input name="batch" type="number" value={values.batch} onChange={change} placeholder="e.g. 2025" />
          {errors.batch && <span className="field-error">{errors.batch}</span>}
        </label>

        <label>
          Capacity
          <input name="capacity" type="number" value={values.capacity} onChange={change} placeholder="e.g. 60" />
          {errors.capacity && <span className="field-error">{errors.capacity}</span>}
        </label>

        <label>
          Qualification required
          <textarea
            name="qualification"
            rows={3}
            value={values.qualification}
            onChange={change}
            placeholder="e.g. B.E./B.Tech in CSE/IT with a valid GATE score"
          />
          {errors.qualification && <span className="field-error">{errors.qualification}</span>}
        </label>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={saving}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : editing ? 'Save changes' : 'Add domain'}
          </button>
        </div>
      </form>
    </div>
  );
}
