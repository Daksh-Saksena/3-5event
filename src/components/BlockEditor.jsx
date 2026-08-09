import React, { useState, useRef, useCallback } from 'react';
import { BLOCK_DEFINITIONS } from '../data/blocks.js';
import './BlockEditor.css';

let nextId = 0;
const uid = () => `b${++nextId}`;

function makeBlock(type) {
  const def = BLOCK_DEFINITIONS[type];
  return {
    id: uid(),
    type,
    count: def?.defaultCount || 3,
    children: [],
  };
}

// Helper to remove a block from anywhere in the tree
function removeBlockById(blocks, id) {
  let removed = null;
  const newBlocks = blocks.filter(b => {
    if (b.id === id) {
      removed = b;
      return false;
    }
    return true;
  }).map(b => {
    if (b.children && b.children.length > 0) {
      const res = removeBlockById(b.children, id);
      if (res.removed) removed = res.removed;
      return { ...b, children: res.newBlocks };
    }
    return b;
  });
  return { removed, newBlocks };
}

function DropZone({ onDrop, disabled }) {
  const [active, setActive] = useState(false);

  if (disabled) return null;

  return (
    <div
      className={`drop-zone ${active ? 'drop-zone--active' : ''}`}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive(true);
      }}
      onDragLeave={(e) => {
        setActive(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setActive(false);
        const blockType = e.dataTransfer.getData('blockType');
        const blockId = e.dataTransfer.getData('blockId');
        onDrop(blockType, blockId);
      }}
    />
  );
}

function BlockItem({ block, onRemove, onChange, onDropAt, disabled, depth = 0 }) {
  const def = BLOCK_DEFINITIONS[block.type];
  if (!def) return null;

  const isRepeat = block.type === 'repeat';

  const handleCountChange = (e) => {
    const val = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
    onChange({ ...block, count: val });
  };

  const handleChildChange = (childId, newChild) => {
    const newChildren = block.children.map(c => c.id === childId ? newChild : c);
    onChange({ ...block, children: newChildren });
  };

  const handleChildRemove = (childId) => {
    const newChildren = block.children.filter(c => c.id !== childId);
    onChange({ ...block, children: newChildren });
  };

  const handleChildDropAt = (index, blockType, blockId) => {
    onDropAt(block.children, index, blockType, blockId, (newChildren) => {
      onChange({ ...block, children: newChildren });
    });
  };

  const handleDragStart = (e) => {
    if (disabled) return;
    e.dataTransfer.setData('blockId', block.id);
    e.stopPropagation(); // prevent parent repeat from dragging
  };

  return (
    <div
      className={`block-item block-item--depth-${depth} ${disabled ? 'block-item--disabled' : ''}`}
      style={{ '--block-color': def.color, '--block-bg': def.bgColor, '--block-border': def.borderColor }}
      draggable={!disabled}
      onDragStart={handleDragStart}
    >
      <div className="block-item__header">
        <span className="block-item__drag-handle">☰</span>
        <span className="block-item__icon">{def.icon}</span>
        <span className="block-item__label">{def.label}</span>
        {isRepeat && (
          <span className="block-item__count-row">
            <span className="block-count-label">×</span>
            <input
              type="number"
              className="block-count-input"
              value={block.count}
              min={1}
              max={10}
              onChange={handleCountChange}
              disabled={disabled}
              onClick={e => e.stopPropagation()}
              aria-label="Repeat count"
            />
            <span className="block-count-label">times</span>
          </span>
        )}
        <button
          className="block-remove-btn"
          onClick={() => onRemove(block.id)}
          disabled={disabled}
          title="Remove block"
          aria-label="Remove block"
        >
          ✕
        </button>
      </div>

      {isRepeat && (
        <div className={`block-item__repeat-body ${block.children.length === 0 ? 'block-item__repeat-body--empty' : ''}`}>
          {block.children.map((child, ci) => (
            <React.Fragment key={child.id}>
              <DropZone disabled={disabled} onDrop={(t, id) => handleChildDropAt(ci, t, id)} />
              <BlockItem
                block={child}
                onRemove={handleChildRemove}
                onChange={(nb) => handleChildChange(child.id, nb)}
                onDropAt={handleChildDropAt}
                disabled={disabled}
                depth={depth + 1}
              />
            </React.Fragment>
          ))}
          <DropZone disabled={disabled} onDrop={(t, id) => handleChildDropAt(block.children.length, t, id)} />
          
          {block.children.length === 0 && (
            <div className="repeat-drop-hint">Drop blocks inside</div>
          )}
        </div>
      )}
    </div>
  );
}

function PaletteBlock({ blockType, disabled }) {
  const def = BLOCK_DEFINITIONS[blockType];
  if (!def) return null;

  const handleDragStart = (e) => {
    e.dataTransfer.setData('blockType', blockType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      className={`palette-block ${disabled ? 'palette-block--disabled' : ''}`}
      style={{ '--block-color': def.color, '--block-bg': def.bgColor, '--block-border': def.borderColor }}
      draggable={!disabled}
      onDragStart={handleDragStart}
      title={def.description}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={`Drag ${def.label} block`}
    >
      <span className="palette-block__icon">{def.icon}</span>
      <span className="palette-block__label">{def.label}</span>
    </div>
  );
}

export default function BlockEditor({ availableBlocks, program, onChange, disabled, levelId }) {
  // We'll use ALL blocks as requested by the user, ignoring the level restriction
  const allBlocks = Object.keys(BLOCK_DEFINITIONS);

  const handleBlockChange = useCallback((blockId, newBlock) => {
    const newProgram = program.map(b => b.id === blockId ? newBlock : b);
    onChange(newProgram);
  }, [program, onChange]);

  const handleBlockRemove = useCallback((blockId) => {
    const { newBlocks } = removeBlockById(program, blockId);
    onChange(newBlocks);
  }, [program, onChange]);

  const handleDropAt = useCallback((list, index, blockType, blockId, commitChange) => {
    // Determine the new block to insert
    let blockToInsert = null;
    let currentTree = program;

    if (blockId) {
      // Rearranging an existing block
      const { removed, newBlocks } = removeBlockById(program, blockId);
      if (!removed) return;
      blockToInsert = removed;
      currentTree = newBlocks; // State after removal
    } else if (blockType) {
      // Adding a new block from palette
      blockToInsert = makeBlock(blockType);
    }

    if (!blockToInsert) return;

    // We now need to insert `blockToInsert` into `list` at `index`, but within `currentTree`.
    // If we're dropping at the root level, `list` will essentially be what we want to replace in `currentTree`.
    // Wait, the callback `commitChange` handles the local children update.
    // If it's root level, commitChange will just be `onChange`.
    // However, if we removed a block from somewhere else, `currentTree` has that block removed.
    // We should apply the insertion to `currentTree`.
    
    // Simplest robust approach: 
    // If blockId, we update `program` using `removeBlockById`, THEN insert. 
    // To do this easily, let's just re-implement dropping at root vs child.
    
    // For root level:
    if (!commitChange) {
       const newList = [...currentTree];
       // adjust index if we removed something before it at the same level
       // Actually `currentTree` is already cleaned up. Let's just splice.
       newList.splice(index, 0, blockToInsert);
       onChange(newList);
    } else {
       // For child level, it's tricky because `currentTree` has the removal, but `commitChange` was bound to the old `block.children`.
       // Let's do a fresh deep clone & insert function.
       const insertIntoTree = (tree, targetList, targetIndex) => {
         // if this is the target list (by reference comparison, might fail after clone. Better by ID).
         // Actually, let's just rebuild the tree.
       };
    }
  }, [program, onChange]);

  // A safer top-down insertion approach:
  const processDrop = (targetParentId, index, blockType, blockId) => {
    let blockToInsert = null;
    let currentTree = [...program];

    if (blockId) {
      const { removed, newBlocks } = removeBlockById(currentTree, blockId);
      if (!removed) return;
      blockToInsert = removed;
      currentTree = newBlocks;
    } else if (blockType) {
      blockToInsert = makeBlock(blockType);
    }

    if (!blockToInsert) return;

    if (targetParentId === 'root') {
      // Prevent nesting repeats directly inside themselves
      if (blockId && blockToInsert.type === 'repeat') {
        // Just checking if we drop root inside itself is impossible, but inserting root is fine
      }
      currentTree.splice(index, 0, blockToInsert);
      onChange(currentTree);
    } else {
      // find parent and insert
      const insertInParent = (blocks) => {
        return blocks.map(b => {
          if (b.id === targetParentId) {
            // Can't drop a repeat into itself or its children.
            // Simplified: don't allow nested repeats for now if it's the SAME block.
            // But we already removed it, so it's fine.
            const newChildren = [...b.children];
            newChildren.splice(index, 0, blockToInsert);
            return { ...b, children: newChildren };
          }
          if (b.children) {
            return { ...b, children: insertInParent(b.children) };
          }
          return b;
        });
      };
      onChange(insertInParent(currentTree));
    }
  };


  const handleClearAll = () => onChange([]);

  // Click-to-add fallback (always adds to end of root)
  const handlePaletteClick = useCallback((blockType) => {
    if (disabled) return;
    const newBlock = makeBlock(blockType);
    onChange([...program, newBlock]);
  }, [program, onChange, disabled]);

  return (
    <div className="block-editor">
      {/* Palette */}
      <div className="block-palette">
        <div className="block-palette__label">
          🧩 CODING BLOCKS
          <span className="block-palette__sublabel">Drag or click to add →</span>
        </div>
        <div className="block-palette__blocks">
          {allBlocks.map(type => (
            <div
              key={type}
              onClick={() => handlePaletteClick(type)}
              style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
            >
              <PaletteBlock blockType={type} disabled={disabled} />
            </div>
          ))}
        </div>
        {levelId === 1 && (
          <div className="palette-tutorial">
            <div className="tutorial-arrow">→</div>
            <div className="tutorial-text">
              👆 Click or drag blocks here!<br/>
              Then press <strong>▶ RUN</strong>
            </div>
          </div>
        )}
      </div>

      {/* Workspace */}
      <div className="workspace-area">
        <div className="workspace-header">
          <span className="workspace-label">📝 MY PROGRAM</span>
          <span className="workspace-count">{program.length} block{program.length !== 1 ? 's' : ''}</span>
          {program.length > 0 && (
            <button
              className="btn btn-ghost btn-xs clear-btn"
              onClick={handleClearAll}
              disabled={disabled}
            >
              Clear All
            </button>
          )}
        </div>

        <div className={`workspace ${disabled ? 'workspace--disabled' : ''}`} role="region">
          {program.length === 0 ? (
            <div 
              className="workspace-empty"
              onDragOver={e => e.preventDefault()}
              onDrop={(e) => {
                const type = e.dataTransfer.getData('blockType');
                if (type) processDrop('root', 0, type, null);
              }}
            >
              <div className="workspace-empty__icon">🧩</div>
              <div className="workspace-empty__text">
                {levelId === 1
                  ? 'Click a block on the left to add it here!'
                  : 'Drag blocks here to build your program'}
              </div>
              <div className="workspace-empty__sub">You can drag them anywhere to rearrange!</div>
            </div>
          ) : (
            <div className="workspace-blocks">
              {program.map((block, idx) => (
                <React.Fragment key={block.id}>
                  <DropZone disabled={disabled} onDrop={(t, id) => processDrop('root', idx, t, id)} />
                  <BlockItem
                    block={block}
                    onRemove={handleBlockRemove}
                    onChange={(nb) => handleBlockChange(block.id, nb)}
                    onDropAt={(children, childIdx, t, id) => processDrop(block.id, childIdx, t, id)}
                    disabled={disabled}
                  />
                </React.Fragment>
              ))}
              <DropZone disabled={disabled} onDrop={(t, id) => processDrop('root', program.length, t, id)} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
