// ===========================================
// UI Component Type Definitions
// ===========================================

import { ReactNode } from 'react'

// Base component props
export interface BaseProps {
  className?: string
  children?: ReactNode
  id?: string
  'data-testid'?: string
  style?: React.CSSProperties
}

// Button component types
export interface ButtonProps extends BaseProps {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'ghost'
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
}

// Input component types
export interface InputProps extends BaseProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
  value?: string
  defaultValue?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  error?: string
  label?: string
  helperText?: string
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  onChange?: (value: string) => void
  onFocus?: () => void
  onBlur?: () => void
}

// Modal component types
export interface ModalProps extends BaseProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  closable?: boolean
  closeOnOverlayClick?: boolean
  closeOnEscape?: boolean
  showCloseButton?: boolean
}

// Toast notification types
export interface ToastProps extends BaseProps {
  type?: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  closable?: boolean
  onClose?: () => void
  action?: {
    label: string
    onClick: () => void
  }
}

// Table component types
export interface TableColumn<T = any> {
  key: keyof T | string
  title: string
  sortable?: boolean
  filterable?: boolean
  render?: (value: any, record: T, index: number) => ReactNode
  width?: string | number
  align?: 'left' | 'center' | 'right'
  fixed?: 'left' | 'right'
  className?: string
}

export interface TableProps<T = any> extends BaseProps {
  data: T[]
  columns: TableColumn<T>[]
  loading?: boolean
  emptyText?: string
  rowKey?: keyof T | ((record: T) => string)
  onRowClick?: (record: T, index: number) => void
  pagination?: TablePagination
  selection?: {
    selectedRowKeys: (string | number)[]
    onChange: (selectedRowKeys: (string | number)[]) => void
  }
}

export interface TablePagination {
  current: number
  pageSize: number
  total: number
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  onChange: (page: number, pageSize: number) => void
}

// Form component types
export interface FormField {
  name: string
  label: string
  type: 'text' | 'email' | 'password' | 'number' | 'select' | 'textarea' | 'checkbox' | 'radio'
  required?: boolean
  placeholder?: string
  options?: { value: string; label: string }[]
  validation?: FieldValidation
  dependencies?: string[]
}

export interface FieldValidation {
  required?: boolean | string
  min?: number | { value: number; message: string }
  max?: number | { value: number; message: string }
  minLength?: number | { value: number; message: string }
  maxLength?: number | { value: number; message: string }
  pattern?: RegExp | { value: RegExp; message: string }
  custom?: (value: any) => string | undefined
}

export interface FormProps extends BaseProps {
  fields: FormField[]
  initialValues?: Record<string, any>
  onSubmit: (values: Record<string, any>) => void
  submitText?: string
  resetText?: string
  loading?: boolean
  validationMode?: 'onChange' | 'onBlur' | 'onSubmit'
}

// Card component types
export interface CardProps extends BaseProps {
  title?: string
  subtitle?: string
  header?: ReactNode
  footer?: ReactNode
  hoverable?: boolean
  bordered?: boolean
  loading?: boolean
  actions?: ReactNode[]
}

// Badge component types
export interface BadgeProps extends BaseProps {
  count?: number
  maxCount?: number
  showZero?: boolean
  dot?: boolean
  status?: 'success' | 'processing' | 'default' | 'error' | 'warning'
  color?: string
  text?: string
}

// Avatar component types
export interface AvatarProps extends BaseProps {
  src?: string
  alt?: string
  size?: number | 'small' | 'medium' | 'large'
  shape?: 'circle' | 'square'
  fallback?: ReactNode
  icon?: ReactNode
}

// Loading component types
export interface LoadingProps extends BaseProps {
  size?: 'small' | 'medium' | 'large'
  text?: string
  spinning?: boolean
  tip?: string
}

// Tooltip component types
export interface TooltipProps extends BaseProps {
  title: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  trigger?: 'hover' | 'focus' | 'click'
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
}

// Dropdown component types
export interface DropdownItem {
  key: string
  label: string
  icon?: ReactNode
  disabled?: boolean
  danger?: boolean
  onClick?: () => void
}

export interface DropdownProps extends BaseProps {
  items: DropdownItem[]
  trigger?: 'hover' | 'click' | 'contextMenu'
  placement?: 'bottomLeft' | 'bottomCenter' | 'bottomRight' | 'topLeft' | 'topCenter' | 'topRight'
  visible?: boolean
  onVisibleChange?: (visible: boolean) => void
}

// Theme types
export interface Theme {
  name: string
  colors: {
    primary: string
    secondary: string
    success: string
    warning: string
    error: string
    info: string
    background: string
    surface: string
    text: string
    textSecondary: string
    border: string
  }
  spacing: {
    xs: string
    sm: string
    md: string
    lg: string
    xl: string
  }
  typography: {
    fontFamily: string
    fontSize: {
      xs: string
      sm: string
      md: string
      lg: string
      xl: string
    }
    fontWeight: {
      normal: number
      medium: number
      semibold: number
      bold: number
    }
  }
  borderRadius: {
    sm: string
    md: string
    lg: string
  }
  shadows: {
    sm: string
    md: string
    lg: string
  }
}
