/*
 * Copyright (C) 2023 The Gravitee team (http://gravitee.io)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *         http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { Injectable } from '@angular/core';
import { FormlyFieldConfig } from '@ngx-formly/core';
import { FormlyJsonschema } from '@ngx-formly/core/json-schema';
import { JSONSchema7 } from 'json-schema';
import { castArray, get, isArray, isEmpty, isNil, isObject, set } from 'lodash';
import { Observable } from 'rxjs';
import { AbstractControl } from '@angular/forms';

import { GioIfConfig, GioJsonSchema } from './model/GioJsonSchema';
import { GioJsonSchemaContext } from './model/GioJsonSchemaContext';

@Injectable()
export class GioFormlyJsonSchemaService {
  constructor(private readonly formlyJsonschema: FormlyJsonschema) {}

  public toFormlyFieldConfig(jsonSchema: GioJsonSchema, context?: GioJsonSchemaContext): FormlyFieldConfig {
    const preprocessed = this.preserveGioConfigOnRefs(jsonSchema);
    return this.formlyJsonschema.toFieldConfig(preprocessed, {
      map: (mappedField: FormlyFieldConfig, mapSource: JSONSchema7) => {
        mappedField = this.uiTypeMap(mappedField, mapSource); // Keep first in order to correctly construct tree
        mappedField = this.displayIfMap(mappedField, mapSource, context);
        mappedField = this.uiBorder(mappedField, mapSource);
        mappedField = this.formatMap(mappedField, mapSource);
        mappedField = this.bannerMap(mappedField, mapSource);
        mappedField = this.toggleMap(mappedField, mapSource);
        mappedField = this.disableIfMap(mappedField, mapSource, context);
        mappedField = this.enumLabelMap(mappedField, mapSource);
        mappedField = this.sanitizeOneOf(mappedField, mapSource);
        mappedField = this.deprecatedMap(mappedField, mapSource);
        mappedField = this.uniqueValueMap(mappedField, mapSource);
        mappedField = this.defaultOnlyOnCreateMap(mappedField, mapSource, context);

        return mappedField;
      },
    });
  }

  private displayIfMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7, context?: GioJsonSchemaContext): FormlyFieldConfig {
    const displayIf = getGioIf(mapSource.gioConfig?.displayIf);
    if (displayIf) {
      mappedField.expressions = {
        ...mappedField.expressions,
        hide: field => {
          try {
            return !displayIf({ field, context });
          } catch {
            // Ignore the error and display the field
            return false;
          }
        },
      };
    }

    return mappedField;
  }

  private uiTypeMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (mapSource.gioConfig?.uiType) {
      // Clean the field to avoid conflict and init simple one with given type
      mappedField = {
        key: mappedField.key,
        type: mapSource.gioConfig?.uiType,

        props: {
          ...mappedField.props,
          ...mapSource.gioConfig?.uiTypeProps,
        },
      };
    }

    return mappedField;
  }

  private uiBorder(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (mapSource.gioConfig?.uiBorder) {
      mappedField = {
        ...mappedField,
        props: {
          ...mappedField.props,
          uiBorder: mapSource.gioConfig?.uiBorder,
        },
      };
    }

    return mappedField;
  }

  private formatMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (mapSource.type === 'string' && mapSource.format === 'text') {
      mappedField.type = 'textarea';
      mappedField.props = {
        ...mappedField.props,
        autosize: true,
      };
    } else if (mapSource.type === 'string' && mapSource.format === 'password') {
      mappedField.props = {
        ...mappedField.props,
        type: 'password',
      };
    } else if (mapSource.type === 'string' && mapSource.format === 'gio-code-editor') {
      mappedField.type = 'gio-code-editor';
      mappedField.props = {
        ...mappedField.props,
        monacoEditorConfig: mapSource.gioConfig?.monacoEditorConfig,
      };
    } else if (mapSource.type === 'string' && mapSource.format === 'gio-cron') {
      mappedField.type = 'gio-cron';
      mappedField.props = {
        ...mappedField.props,
      };
    }
    if (mapSource.gioConfig?.el || get(mapSource, ['x-schema-form', 'expression-language'], false)) {
      mappedField.props = {
        ...mappedField.props,
        attributes: {
          ...mappedField.props?.attributes,
          el: 1,
        },
      };
    }
    return mappedField;
  }

  private bannerMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    mappedField.props = {
      ...mappedField.props,
      ...(mapSource.gioConfig?.banner ? getBannerProperties(mapSource.gioConfig.banner) : {}),
    };

    return mappedField;
  }

  private toggleMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (mapSource.type === 'boolean') {
      mappedField.type = 'toggle';
    }

    return mappedField;
  }

  private disableIfMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7, context?: GioJsonSchemaContext): FormlyFieldConfig {
    const disableIf = getGioIf(mapSource.gioConfig?.disableIf);
    if (disableIf) {
      const propsDisabled: ((field: FormlyFieldConfig) => boolean) | Observable<boolean> = field => {
        const isReadOnly = field.props?.readonly === true;
        const isParentDisabled = field.options?.formState?.parentDisabled === true;
        if (isParentDisabled || isReadOnly) {
          // Useful when field is readonly to avoid to enable it
          field.formControl?.disable({ emitEvent: false });
          // if the parent is already disabled there is no need to change anything at the child level
          return false;
        }

        try {
          const isDisabled = disableIf({ field, context });
          // Useful when full form is re-enabled to sync the fromControl enable/disable state
          isDisabled ? field.formControl?.disable({ emitEvent: false }) : field.formControl?.enable({ emitEvent: false });
          return isDisabled;
        } catch {
          // Ignore the error and keep default value
          return field.props?.disabled || false;
        }
      };

      mappedField.expressions = {
        ...mappedField.expressions,
        'props.disabled': propsDisabled,
      };
    }

    return mappedField;
  }

  private enumLabelMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (!isArray(mappedField.props?.options)) {
      return mappedField;
    }

    const enumLabelMapInObject =
      mapSource.enum && !isEmpty(mapSource.enum) && mapSource.gioConfig?.enumLabelMap ? mapSource.gioConfig?.enumLabelMap : null;
    const enumLabelMapInArrayItem =
      mapSource.items &&
      mapSource.type === 'array' &&
      !isEmpty((mapSource.items as JSONSchema7).enum) &&
      (mapSource.items as JSONSchema7)?.gioConfig?.enumLabelMap
        ? (mapSource.items as JSONSchema7)?.gioConfig?.enumLabelMap
        : null;

    if (enumLabelMapInObject || enumLabelMapInArrayItem) {
      mappedField.props = {
        ...mappedField.props,
        options: mappedField.props?.options?.map(({ value }) => {
          return {
            label: (enumLabelMapInObject || enumLabelMapInArrayItem)?.[value] ?? value,
            value: value,
          };
        }),
      };
    }

    return mappedField;
  }

  /**
   * A schema `default` cannot tell a brand-new record (empty model) from an existing one that simply
   * predates this field -- both look identical to Formly (the field's value is `undefined`). Scoping the
   * default to `context.isNewStep === true` keeps it from being silently written into an existing record
   * the next time it is opened and saved.
   */
  private defaultOnlyOnCreateMap(
    mappedField: FormlyFieldConfig,
    mapSource: JSONSchema7,
    context?: GioJsonSchemaContext,
  ): FormlyFieldConfig {
    if (mapSource.gioConfig?.defaultOnlyOnCreate && mappedField.defaultValue !== undefined && context?.isNewStep !== true) {
      delete mappedField.defaultValue;
    }

    return mappedField;
  }

  /**
   * Remove the label of the oneOf fields to avoid to display it twice (with the select and the object title)
   */
  private sanitizeOneOf(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (!mapSource.oneOf || !mappedField.fieldGroup || mappedField.fieldGroup.length < 1) {
      return mappedField;
    }

    const parentFieldGroup = mappedField.fieldGroup[mappedField.fieldGroup.length - 1];
    if (!parentFieldGroup || parentFieldGroup?.type != 'multischema') {
      return mappedField;
    }

    const contentFieldGroup = get(parentFieldGroup, 'fieldGroup[1]');
    if (!contentFieldGroup) {
      return mappedField;
    }

    contentFieldGroup.fieldGroup?.forEach((field: FormlyFieldConfig) => {
      set(field, 'props.label', undefined);
    });

    return mappedField;
  }

  private deprecatedMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    if (mapSource.deprecated) {
      return {};
    }

    return mappedField;
  }

  /**
   * Formly's $ref resolution only preserves title, description, default and widget from sibling properties.
   * This method walks the schema and inlines $ref definitions when gioConfig is present alongside a $ref,
   * so that gioConfig is not lost during resolution.
   */
  private preserveGioConfigOnRefs(schema: GioJsonSchema): GioJsonSchema {
    return this.walkSchema(schema, schema);
  }

  private walkSchema(node: GioJsonSchema, root: GioJsonSchema): GioJsonSchema {
    if (!isObject(node) || isArray(node)) {
      return node;
    }

    let result = { ...node };

    // If this node has a $ref alongside gioConfig, inline the resolved definition
    if (result.$ref && result.gioConfig) {
      const resolved = this.resolveRef(result.$ref, root);
      if (resolved) {
        const { $ref, ...rest } = result;
        result = { ...resolved, ...rest };
      }
    }

    // Recurse into all nested objects and arrays to cover properties, items,
    // allOf/oneOf/anyOf, definitions, gioExternalDefinitions, dependencies, etc.
    for (const [key, value] of Object.entries(result)) {
      if (key === 'gioConfig') continue;
      if (isArray(value)) {
        result = {
          ...result,
          [key]: value.map(item => (isObject(item) && !isArray(item) ? this.walkSchema(item as GioJsonSchema, root) : item)),
        };
      } else if (isObject(value)) {
        result = { ...result, [key]: this.walkSchema(value as GioJsonSchema, root) };
      }
    }

    return result;
  }

  private resolveRef(ref: string, root: GioJsonSchema): GioJsonSchema | null {
    const [, pointer] = ref.split('#/');
    if (!pointer) {
      return null;
    }
    return pointer
      .split('/')
      .reduce<GioJsonSchema | null>((acc, path) => (acc && ((acc as Record<string, unknown>)[path] as GioJsonSchema)) ?? null, root);
  }

  private uniqueValueMap(mappedField: FormlyFieldConfig, mapSource: JSONSchema7): FormlyFieldConfig {
    let fieldNameWithErrors: string | undefined = undefined;
    if (mapSource.gioConfig?.uniqueItemProperties) {
      mappedField = {
        ...mappedField,
        validators: {
          ...mappedField.validators,
          uniqueFields: {
            expression: (control: AbstractControl) => {
              const items = control.value;
              const uniqueProps = mapSource.gioConfig?.uniqueItemProperties ?? [];
              if (!Array.isArray(items) || !uniqueProps.length) return true;

              for (const prop of uniqueProps) {
                const values = items.map(i => i?.[prop]).filter(v => v != null);
                if (new Set(values).size !== values.length) {
                  fieldNameWithErrors = prop;
                  return false;
                }
              }

              return true;
            },
            message: (_error: unknown, _field: FormlyFieldConfig) => `${fieldNameWithErrors || 'This field'} must be unique`,
          },
        },
      };
    }
    return mappedField;
  }
}

const getBannerProperties = (banner: { title: string; text: string } | { text: string }) => {
  return {
    bannerText: banner.text,
    bannerTitle: 'title' in banner ? banner.title : undefined,
  };
};

const getGioIf = (
  gioIf?: GioIfConfig,
): ((args: { field: FormlyFieldConfig; context?: Record<string, unknown> }) => boolean) | undefined => {
  const $eq = gioIf?.$eq;
  if (isNil($eq) || !isObject($eq)) {
    return undefined;
  }

  return ({ field, context }) => {
    if (!field) {
      return false;
    }

    return Object.entries($eq)
      .map(([k, v]) => ({ path: k, eqValue: castArray(v) }))
      .every(({ path, eqValue }) => {
        const value = resolveGioIfPath(path, field, context);

        return eqValue.includes(value as string | number | boolean);
      });
  };
};

/**
 * Resolves a `displayIf` / `disableIf` path against the form state.
 *
 * Path syntax (backward compatible):
 *   - `value.<dotPath>` / `context.<dotPath>` → root model / external context (legacy)
 *   - `./<dotPath>`                          → current scope (`field.model`)
 *   - `../<dotPath>` (any depth)             → walks up the ancestor chain by one
 *                                              scope per `..`, where a "scope" is an
 *                                              ancestor whose `model` differs from
 *                                              the previous one (Formly wrappers that
 *                                              share the same model are skipped).
 *
 * Relative paths let conditions inside an array item (or a sub-object of an item)
 * reference siblings or item-level fields, which is impossible with `value.` since
 * the array index of the current row is unknown.
 */
const resolveGioIfPath = (path: string, field: FormlyFieldConfig, context?: Record<string, unknown>): unknown => {
  if (path === 'value' || path.startsWith('value.')) {
    const root = getRootModel(field);
    return path === 'value' ? root : get(root, path.slice('value.'.length));
  }
  if (path === 'context' || path.startsWith('context.')) {
    return path === 'context' ? context : get(context, path.slice('context.'.length));
  }
  if (path.startsWith('./') || path.startsWith('../') || path === '.' || path === '..') {
    let upCount = 0;
    let rest = path;
    let consumed = true;
    while (consumed) {
      consumed = false;
      if (rest.startsWith('../')) {
        upCount++;
        rest = rest.slice(3);
        consumed = true;
      } else if (rest === '..') {
        upCount++;
        rest = '';
      } else if (rest.startsWith('./')) {
        rest = rest.slice(2);
        consumed = true;
      } else if (rest === '.') {
        rest = '';
      }
    }
    const scope = getModelChain(field)[upCount];
    return rest === '' ? scope : get(scope, rest);
  }
  return undefined;
};

const getRootModel = (field: FormlyFieldConfig): unknown => {
  let cur = field;
  while (cur.parent) cur = cur.parent;
  return cur.model;
};

const getModelChain = (field: FormlyFieldConfig): unknown[] => {
  const chain: unknown[] = [];
  let cur: FormlyFieldConfig | undefined = field;
  let last: unknown = MODEL_CHAIN_SENTINEL;
  while (cur) {
    if (cur.model !== last) {
      chain.push(cur.model);
      last = cur.model;
    }
    cur = cur.parent;
  }
  return chain;
};

const MODEL_CHAIN_SENTINEL = Symbol('model-chain-sentinel');
